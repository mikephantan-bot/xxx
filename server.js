const express = require("express");
const http = require("http");
const path = require("path");
const fs = require("fs");
const os = require("os");
const { Server } = require("socket.io");
const { QUESTION_BANK } = require("./questions");

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*" }
});

const publicDir = path.join(__dirname, "public");
app.use(express.static(publicDir));

// Fallback route so Render works even if index.html is placed at root
app.get("/", (req, res) => {
  const inPublic = path.join(publicDir, "index.html");
  const inRoot = path.join(__dirname, "index.html");
  if (fs.existsSync(inPublic)) return res.sendFile(inPublic);
  if (fs.existsSync(inRoot)) return res.sendFile(inRoot);
  res.status(404).send("Không tìm thấy file index.html.");
});

const VALID_TOPICS = ["general", "plastic", "fiber"];
const QUESTION_TIME_MS = 15000;
const AUTO_NEXT_MS = 2800;
const MAX_TEAM_PLAYERS = 20;
const MAX_CHAT_HISTORY = 60;

const rooms = new Map();

function generateRoomCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  do {
    code = "";
    for (let i = 0; i < 6; i++) {
      code += chars[Math.floor(Math.random() * chars.length)];
    }
  } while (rooms.has(code));
  return code;
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function sanitizeTopics(topics) {
  if (!Array.isArray(topics)) return [...VALID_TOPICS];
  const clean = [...new Set(topics.filter(t => VALID_TOPICS.includes(t)))];
  return clean.length ? clean : [...VALID_TOPICS];
}

function getAvailablePool(topics) {
  const set = new Set(topics);
  return QUESTION_BANK.filter(q => set.has(q.topic));
}

function sanitizeQuestionCount(requested, topics) {
  const poolLen = getAvailablePool(topics).length;
  const num = Number(requested) || 10;
  return Math.max(1, Math.min(num, poolLen));
}

function prepareQuestions(room) {
  const fullPool = getAvailablePool(room.topics);
  const count = sanitizeQuestionCount(room.questionCount, room.topics);

  let unused = fullPool.filter(q => !room.usedQuestionIds.has(q.id));
  let selected = [];
  if (unused.length >= count) {
    selected = shuffle(unused).slice(0, count);
  } else {
    selected = [...shuffle(unused)];
    room.usedQuestionIds.clear();
    const chosenIds = new Set(selected.map(q => q.id));
    const refill = shuffle(fullPool.filter(q => !chosenIds.has(q.id)));
    selected = [...selected, ...refill.slice(0, count - selected.length)];
  }
  selected.forEach(q => room.usedQuestionIds.add(q.id));

  return selected.map(q => {
    const indexed = q.options.map((text, idx) => ({ text, isCorrect: idx === q.answer }));
    const mixed = shuffle(indexed);
    return {
      ...q,
      options: mixed.map(x => x.text),
      answer: mixed.findIndex(x => x.isCorrect)
    };
  });
}

function avgMs(list) {
  if (!list || !list.length) return null;
  return Math.round(list.reduce((a, b) => a + b, 0) / list.length);
}

function clearRoomTimers(room) {
  if (room.roundTimer) { clearTimeout(room.roundTimer); room.roundTimer = null; }
  if (room.nextTimer) { clearTimeout(room.nextTimer); room.nextTimer = null; }
  if (room.countdownInterval) { clearInterval(room.countdownInterval); room.countdownInterval = null; }
}

function getActivePlayers(room) {
  return room.players.filter(p => p.role === "player");
}

function getSpectators(room) {
  return room.players.filter(p => p.role === "spectator");
}

function assignCaptains(room) {
  if (room.mode !== "team") return;
  for (const t of [1, 2]) {
    const currentCaptain = room.players.find(
      p => p.id === room.teams[t].captainId && p.role === "player" && p.team === t
    );
    if (!currentCaptain) {
      const candidates = room.players
        .filter(p => p.role === "player" && p.team === t)
        .sort((a, b) => a.joinOrder - b.joinOrder);
      room.teams[t].captainId = candidates.length ? candidates[0].id : null;
    }
  }
}

function getRoomSummary(room) {
  assignCaptains(room);
  const activePlayers = getActivePlayers(room);
  const spectators = getSpectators(room);
  const t1Members = activePlayers.filter(p => p.team === 1);
  const t2Members = activePlayers.filter(p => p.team === 2);
  const availableQuestions = getAvailablePool(room.topics).length;
  const effectiveQuestionCount = sanitizeQuestionCount(room.questionCount, room.topics);

  return {
    code: room.code,
    mode: room.mode,
    topics: room.topics,
    questionCount: effectiveQuestionCount,
    availableQuestions,
    status: room.status,
    hostId: room.hostId,
    teams: {
      1: {
        name: room.teams[1].name,
        captainId: room.teams[1].captainId,
        wins: room.teams[1].wins,
        totalQuestionPoints: room.teams[1].totalQuestionPoints,
        count: t1Members.length
      },
      2: {
        name: room.teams[2].name,
        captainId: room.teams[2].captainId,
        wins: room.teams[2].wins,
        totalQuestionPoints: room.teams[2].totalQuestionPoints,
        count: t2Members.length
      }
    },
    isBalanced: room.mode === "team"
      ? (t1Members.length >= 1 && t1Members.length === t2Members.length)
      : (activePlayers.length === 2),
    totalMatches: room.totalMatches,
    currentMatchNumber: room.currentMatchNumber,
    picks: room.picks,
    activeFighters: room.activeFighters,
    matchHistory: room.matchHistory,
    spectatorCount: spectators.length,
    players: room.players.map(p => ({
      id: p.id,
      name: p.name,
      role: p.role, // "player" | "spectator"
      team: p.team, // 1 | 2 | 0
      joinOrder: p.joinOrder,
      isHost: p.id === room.hostId,
      isCaptain: room.mode === "team" && p.role === "player" && (p.id === room.teams[1].captainId || p.id === room.teams[2].captainId),
      hasPlayed: p.hasPlayed,
      score: p.score,
      streak: p.streak,
      avgMs: avgMs(p.times)
    }))
  };
}

function pushSystemChat(room, text) {
  const msg = {
    id: Date.now() + "-" + Math.random().toString(36).slice(2, 6),
    system: true,
    text,
    time: new Date().toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" })
  };
  room.chatHistory.push(msg);
  if (room.chatHistory.length > MAX_CHAT_HISTORY) room.chatHistory.shift();
  io.to(room.code).emit("chat_message", msg);
}

function startDuelBetweenFighters(room, f1Id, f2Id) {
  clearRoomTimers(room);
  room.status = "playing";
  room.activeFighters = { 1: f1Id, 2: f2Id };
  room.questions = prepareQuestions(room);
  room.currentIndex = 0;
  room.roundActive = false;
  room.duelHistory = [];

  [f1Id, f2Id].forEach(fid => {
    const p = room.players.find(x => x.id === fid);
    if (p) {
      p.score = 0;
      p.streak = 0;
      p.times = [];
      p.attempts = 0;
      p.correctCount = 0;
      p.locked = false;
    }
  });

  io.to(room.code).emit("match_starting", {
    room: getRoomSummary(room),
    totalQuestions: room.questions.length
  });

  let count = 3;
  io.to(room.code).emit("countdown", { value: count });

  room.countdownInterval = setInterval(() => {
    count -= 1;
    if (count >= 0) {
      io.to(room.code).emit("countdown", { value: count });
    } else {
      clearInterval(room.countdownInterval);
      room.countdownInterval = null;
      sendQuestion(room, 0);
    }
  }, 650);
}

function sendQuestion(room, index) {
  clearRoomTimers(room);
  room.currentIndex = index;
  room.roundActive = true;
  room.roundStartTime = Date.now();

  [room.activeFighters[1], room.activeFighters[2]].forEach(fid => {
    const p = room.players.find(x => x.id === fid);
    if (p) p.locked = false;
  });

  const q = room.questions[index];
  io.to(room.code).emit("question_start", {
    index,
    total: room.questions.length,
    topicLabel: q.topicLabel,
    q: q.q,
    options: q.options,
    durationMs: QUESTION_TIME_MS,
    room: getRoomSummary(room)
  });

  room.roundTimer = setTimeout(() => {
    if (room.roundActive) {
      finishRound(room, null, QUESTION_TIME_MS);
    }
  }, QUESTION_TIME_MS);
}

function finishRound(room, winnerPlayer, timeMs) {
  if (!room.roundActive) return;
  room.roundActive = false;
  clearRoomTimers(room);

  const q = room.questions[room.currentIndex];
  const winnerTeam = winnerPlayer ? winnerPlayer.team : 0;

  room.duelHistory.push({
    index: room.currentIndex,
    topicLabel: q.topicLabel,
    q: q.q,
    options: q.options,
    answer: q.answer,
    explain: q.explain,
    winnerTeam,
    winnerId: winnerPlayer ? winnerPlayer.id : null,
    winnerName: winnerPlayer ? winnerPlayer.name : null,
    timeMs
  });

  io.to(room.code).emit("round_result", {
    index: room.currentIndex,
    total: room.questions.length,
    winnerTeam,
    winnerId: winnerPlayer ? winnerPlayer.id : null,
    winnerName: winnerPlayer ? winnerPlayer.name : null,
    timeMs,
    correctAnswer: q.answer,
    explain: q.explain,
    nextInMs: AUTO_NEXT_MS,
    room: getRoomSummary(room)
  });

  room.nextTimer = setTimeout(() => {
    advanceMatch(room);
  }, AUTO_NEXT_MS);
}

function advanceMatch(room) {
  clearRoomTimers(room);
  if (room.currentIndex + 1 >= room.questions.length) {
    finishSingleDuel(room);
  } else {
    sendQuestion(room, room.currentIndex + 1);
  }
}

function computeDuelOutcome(room) {
  const f1 = room.players.find(p => p.id === room.activeFighters[1]);
  const f2 = room.players.find(p => p.id === room.activeFighters[2]);
  const totalQ = room.questions.length;

  const buildStats = (p, teamNum) => {
    if (!p) return { id: null, team: teamNum, name: "Đã thoát", score: 0, avgMs: null, bestMs: null, accuracy: 0 };
    return {
      id: p.id,
      team: p.team,
      name: p.name,
      score: p.score,
      avgMs: avgMs(p.times),
      bestMs: p.times.length ? Math.min(...p.times) : null,
      accuracy: p.attempts ? Math.round((p.correctCount / p.attempts) * 100) : 0
    };
  };

  const s1 = buildStats(f1, 1);
  const s2 = buildStats(f2, 2);

  let winnerTeam = 0;
  let reason = "";
  if (s1.score > s2.score) {
    winnerTeam = 1;
    reason = `${s1.name} thắng ${s1.score} - ${s2.score} sau ${totalQ} câu hỏi Polymer.`;
  } else if (s2.score > s1.score) {
    winnerTeam = 2;
    reason = `${s2.name} thắng ${s2.score} - ${s1.score} sau ${totalQ} câu hỏi Polymer.`;
  } else if (s1.avgMs !== null && s2.avgMs !== null && Math.abs(s1.avgMs - s2.avgMs) > 1) {
    if (s1.avgMs < s2.avgMs) {
      winnerTeam = 1;
      reason = `Hòa điểm (${s1.score} - ${s2.score}) nhưng ${s1.name} phản xạ nhanh hơn (${(s1.avgMs / 1000).toFixed(2)}s vs ${(s2.avgMs / 1000).toFixed(2)}s)!`;
    } else {
      winnerTeam = 2;
      reason = `Hòa điểm (${s1.score} - ${s2.score}) nhưng ${s2.name} phản xạ nhanh hơn (${(s2.avgMs / 1000).toFixed(2)}s vs ${(s1.avgMs / 1000).toFixed(2)}s)!`;
    }
  } else {
    winnerTeam = 0;
    reason = `Trận đấu bất phân thắng bại với tỉ số ${s1.score} - ${s2.score}!`;
  }

  return { f1, f2, s1, s2, winnerTeam, reason };
}

function finishSingleDuel(room) {
  clearRoomTimers(room);
  const { f1, f2, s1, s2, winnerTeam, reason } = computeDuelOutcome(room);

  if (room.mode === "solo") {
    room.status = "finished";
    room.lastResultPayload = {
      type: "solo",
      winnerTeam,
      reason,
      stats: [s1, s2],
      history: room.duelHistory
    };
    io.to(room.code).emit("solo_finished", {
      winnerTeam,
      reason,
      stats: [s1, s2],
      history: room.duelHistory,
      room: getRoomSummary(room)
    });
    return;
  }

  if (f1) f1.hasPlayed = true;
  if (f2) f2.hasPlayed = true;

  room.teams[1].totalQuestionPoints += s1.score;
  room.teams[2].totalQuestionPoints += s2.score;
  if (winnerTeam === 1) room.teams[1].wins += 1;
  if (winnerTeam === 2) room.teams[2].wins += 1;

  const matchRecord = {
    matchNumber: room.currentMatchNumber,
    p1Name: s1.name,
    p2Name: s2.name,
    p1Score: s1.score,
    p2Score: s2.score,
    p1AvgMs: s1.avgMs,
    p2AvgMs: s2.avgMs,
    winnerTeam,
    winnerName: winnerTeam === 1 ? s1.name : winnerTeam === 2 ? s2.name : "Hoà",
    reason
  };
  room.matchHistory.push(matchRecord);

  const hasMoreMatches = room.currentMatchNumber < room.totalMatches;
  room.status = hasMoreMatches ? "match_intermission" : "finished";

  if (hasMoreMatches) {
    room.lastIntermissionPayload = { matchRecord };
    io.to(room.code).emit("team_match_finished", {
      matchRecord,
      stats: [s1, s2],
      duelHistory: room.duelHistory,
      room: getRoomSummary(room)
    });
  } else {
    let grandWinnerTeam = 0;
    let grandReason = "";
    const w1 = room.teams[1].wins;
    const w2 = room.teams[2].wins;
    const q1 = room.teams[1].totalQuestionPoints;
    const q2 = room.teams[2].totalQuestionPoints;

    if (w1 > w2) {
      grandWinnerTeam = 1;
      grandReason = `${room.teams[1].name} thắng chung cuộc ${w1} - ${w2} trận!`;
    } else if (w2 > w1) {
      grandWinnerTeam = 2;
      grandReason = `${room.teams[2].name} thắng chung cuộc ${w2} - ${w1} trận!`;
    } else if (q1 > q2) {
      grandWinnerTeam = 1;
      grandReason = `Hoà số trận (${w1} - ${w2}) nhưng ${room.teams[1].name} thắng tổng số câu đúng (${q1} vs ${q2})!`;
    } else if (q2 > q1) {
      grandWinnerTeam = 2;
      grandReason = `Hoà số trận (${w1} - ${w2}) nhưng ${room.teams[2].name} thắng tổng số câu đúng (${q2} vs ${q1})!`;
    } else {
      grandWinnerTeam = 0;
      grandReason = `Hai đội hoà nhau tuyệt đối (${w1} - ${w2} trận, tổng ${q1} câu đúng)!`;
    }

    room.lastResultPayload = {
      type: "team",
      grandWinnerTeam,
      grandReason,
      lastMatchRecord: matchRecord,
      lastDuelHistory: room.duelHistory
    };

    io.to(room.code).emit("team_grand_finished", {
      grandWinnerTeam,
      grandReason,
      lastMatchRecord: matchRecord,
      lastDuelHistory: room.duelHistory,
      room: getRoomSummary(room)
    });
  }
}

function enterPickingPhase(room) {
  clearRoomTimers(room);
  room.currentMatchNumber += 1;
  room.status = "picking";
  room.picks = { 1: null, 2: null };
  room.activeFighters = { 1: null, 2: null };
  io.to(room.code).emit("picking_phase", { room: getRoomSummary(room) });
}

// Sync a late-joining spectator straight into whatever live state the room is currently in
function syncSpectatorLiveState(socket, room) {
  if (room.status === "picking") {
    socket.emit("picking_phase", { room: getRoomSummary(room) });
  } else if (room.status === "playing") {
    socket.emit("match_starting", {
      room: getRoomSummary(room),
      totalQuestions: room.questions.length
    });
    if (room.roundActive && room.questions[room.currentIndex]) {
      const q = room.questions[room.currentIndex];
      const elapsed = Date.now() - room.roundStartTime;
      const remaining = Math.max(500, QUESTION_TIME_MS - elapsed);
      socket.emit("question_start", {
        index: room.currentIndex,
        total: room.questions.length,
        topicLabel: q.topicLabel,
        q: q.q,
        options: q.options,
        durationMs: remaining,
        room: getRoomSummary(room),
        dots: room.duelHistory.map(h => h.winnerTeam)
      });
    }
  } else if (room.status === "match_intermission" && room.lastIntermissionPayload) {
    socket.emit("team_match_finished", {
      matchRecord: room.lastIntermissionPayload.matchRecord,
      room: getRoomSummary(room)
    });
  } else if (room.status === "finished" && room.lastResultPayload) {
    if (room.lastResultPayload.type === "solo") {
      socket.emit("solo_finished", { ...room.lastResultPayload, room: getRoomSummary(room) });
    } else {
      socket.emit("team_grand_finished", { ...room.lastResultPayload, room: getRoomSummary(room) });
    }
  }
}

// ==================== SOCKET.IO HANDLERS ====================
io.on("connection", (socket) => {
  socket.on("create_room", ({ playerName, topics, questionCount, mode, joinAsSpectator }) => {
    const cleanName = String(playerName || "Người chơi 1").trim().slice(0, 18) || "Người chơi 1";
    const cleanTopics = sanitizeTopics(topics);
    const cleanCount = sanitizeQuestionCount(questionCount, cleanTopics);
    const cleanMode = mode === "team" ? "team" : "solo";
    const isSpec = Boolean(joinAsSpectator);
    const code = generateRoomCode();

    const room = {
      code,
      mode: cleanMode,
      hostId: socket.id,
      topics: cleanTopics,
      questionCount: cleanCount,
      status: "waiting",
      joinCounter: 1,
      teams: {
        1: { name: "Đội Xanh", captainId: isSpec ? null : socket.id, wins: 0, totalQuestionPoints: 0 },
        2: { name: "Đội Đỏ", captainId: null, wins: 0, totalQuestionPoints: 0 }
      },
      players: [{
        id: socket.id,
        name: cleanName,
        role: isSpec ? "spectator" : "player",
        team: isSpec ? 0 : 1,
        joinOrder: 1,
        hasPlayed: false,
        score: 0,
        streak: 0,
        times: [],
        attempts: 0,
        correctCount: 0,
        locked: false
      }],
      chatHistory: [],
      usedQuestionIds: new Set(),
      totalMatches: 1,
      currentMatchNumber: 0,
      picks: { 1: null, 2: null },
      activeFighters: { 1: null, 2: null },
      questions: [],
      currentIndex: 0,
      roundActive: false,
      roundStartTime: 0,
      duelHistory: [],
      matchHistory: [],
      lastIntermissionPayload: null,
      lastResultPayload: null,
      roundTimer: null,
      nextTimer: null,
      countdownInterval: null
    };

    rooms.set(code, room);
    socket.join(code);
    socket.data.roomCode = code;

    socket.emit("room_joined", {
      yourId: socket.id,
      room: getRoomSummary(room),
      chatHistory: room.chatHistory
    });
    pushSystemChat(room, `${cleanName} đã tạo phòng (${cleanMode === "team" ? "Đấu Đội" : "Solo"}).`);
  });

  socket.on("join_room", ({ roomCode, playerName, preferSpectator }) => {
    const code = String(roomCode || "").trim().toUpperCase();
    const cleanName = String(playerName || "Người chơi").trim().slice(0, 18) || "Người chơi";
    const room = rooms.get(code);

    if (!room) {
      socket.emit("room_error", { message: "Không tìm thấy phòng có mã này. Hãy kiểm tra lại!" });
      return;
    }

    const activePlayers = getActivePlayers(room);
    const maxPlayers = room.mode === "solo" ? 2 : MAX_TEAM_PLAYERS;
    const matchAlreadyStarted = room.status !== "waiting";
    const roomFullForPlayers = activePlayers.length >= maxPlayers;

    // Late joiners or full-room joiners automatically enter as Spectators!
    const asSpectator = matchAlreadyStarted || Boolean(preferSpectator) || roomFullForPlayers;

    room.joinCounter += 1;
    let assignedTeam = 0;
    if (!asSpectator) {
      const t1Count = activePlayers.filter(p => p.team === 1).length;
      const t2Count = activePlayers.filter(p => p.team === 2).length;
      assignedTeam = t2Count < t1Count ? 2 : 1;
    }

    room.players.push({
      id: socket.id,
      name: cleanName,
      role: asSpectator ? "spectator" : "player",
      team: assignedTeam,
      joinOrder: room.joinCounter,
      hasPlayed: false,
      score: 0,
      streak: 0,
      times: [],
      attempts: 0,
      correctCount: 0,
      locked: false
    });

    assignCaptains(room);
    socket.join(code);
    socket.data.roomCode = code;

    socket.emit("room_joined", {
      yourId: socket.id,
      room: getRoomSummary(room),
      chatHistory: room.chatHistory,
      autoSpectatorNotice: matchAlreadyStarted
        ? "Trận đấu đã bắt đầu — bạn đã tự động vào ở chế độ Người xem!"
        : (roomFullForPlayers && !preferSpectator ? "Phòng đã đủ người thi đấu — bạn đã vào ở chế độ Người xem!" : null)
    });

    io.to(code).emit("room_updated", { room: getRoomSummary(room) });
    pushSystemChat(room, `${cleanName} đã vào phòng${asSpectator ? " (Người xem 👀)" : ""}.`);

    if (matchAlreadyStarted) {
      syncSpectatorLiveState(socket, room);
    }
  });

  socket.on("set_role", ({ roomCode, role, targetTeam }) => {
    const room = rooms.get(roomCode);
    if (!room || room.status !== "waiting") return;
    const player = room.players.find(p => p.id === socket.id);
    if (!player) return;

    if (role === "spectator") {
      player.role = "spectator";
      player.team = 0;
    } else if (role === "player") {
      const activePlayers = getActivePlayers(room);
      const maxPlayers = room.mode === "solo" ? 2 : MAX_TEAM_PLAYERS;
      if (player.role !== "player" && activePlayers.length >= maxPlayers) {
        socket.emit("room_error", { message: "Đã đủ số người thi đấu tối đa!" });
        return;
      }
      player.role = "player";
      if (targetTeam === 1 || targetTeam === 2) {
        player.team = targetTeam;
      } else {
        const t1Count = activePlayers.filter(p => p.team === 1).length;
        const t2Count = activePlayers.filter(p => p.team === 2).length;
        player.team = t2Count < t1Count ? 2 : 1;
      }
    }

    assignCaptains(room);
    io.to(room.code).emit("room_updated", { room: getRoomSummary(room) });
  });

  socket.on("update_settings", ({ roomCode, topics, questionCount }) => {
    const room = rooms.get(roomCode);
    if (!room || room.hostId !== socket.id || room.status !== "waiting") return;
    room.topics = sanitizeTopics(topics);
    room.questionCount = sanitizeQuestionCount(questionCount, room.topics);
    io.to(room.code).emit("room_updated", { room: getRoomSummary(room) });
  });

  socket.on("rename_team", ({ roomCode, teamNum, newName }) => {
    const room = rooms.get(roomCode);
    if (!room || room.mode !== "team" || room.status !== "waiting") return;
    if (teamNum !== 1 && teamNum !== 2) return;
    if (room.teams[teamNum].captainId !== socket.id) return;

    const clean = String(newName || "").trim().slice(0, 20);
    if (!clean) return;
    room.teams[teamNum].name = clean;
    io.to(room.code).emit("room_updated", { room: getRoomSummary(room) });
  });

  socket.on("send_chat", ({ roomCode, text }) => {
    const room = rooms.get(roomCode);
    if (!room) return;
    const sender = room.players.find(p => p.id === socket.id);
    if (!sender) return;

    const cleanText = String(text || "").trim().slice(0, 200);
    if (!cleanText) return;

    const msg = {
      id: Date.now() + "-" + Math.random().toString(36).slice(2, 6),
      system: false,
      senderId: sender.id,
      senderName: sender.name,
      senderRole: sender.role,
      senderTeam: sender.team,
      text: cleanText,
      time: new Date().toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" })
    };
    room.chatHistory.push(msg);
    if (room.chatHistory.length > MAX_CHAT_HISTORY) room.chatHistory.shift();
    io.to(room.code).emit("chat_message", msg);
  });

  socket.on("start_session", ({ roomCode }) => {
    const room = rooms.get(roomCode);
    if (!room || room.hostId !== socket.id || room.status !== "waiting") return;

    const activePlayers = getActivePlayers(room);
    if (room.mode === "solo") {
      if (activePlayers.length !== 2) {
        socket.emit("room_error", { message: "Chế độ Solo cần đúng 2 người tham gia thi đấu!" });
        return;
      }
      const p1 = activePlayers.find(p => p.team === 1) || activePlayers[0];
      const p2 = activePlayers.find(p => p.id !== p1.id);
      p1.team = 1;
      p2.team = 2;
      room.totalMatches = 1;
      room.currentMatchNumber = 1;
      startDuelBetweenFighters(room, p1.id, p2.id);
    } else {
      const t1 = activePlayers.filter(p => p.team === 1);
      const t2 = activePlayers.filter(p => p.team === 2);
      if (t1.length < 1 || t1.length !== t2.length) {
        socket.emit("room_error", { message: `Hai đội cần cân bằng số người thi đấu (hiện tại ${t1.length} vs ${t2.length})!` });
        return;
      }
      room.teams[1].wins = 0;
      room.teams[2].wins = 0;
      room.teams[1].totalQuestionPoints = 0;
      room.teams[2].totalQuestionPoints = 0;
      room.matchHistory = [];
      room.totalMatches = t1.length;
      room.currentMatchNumber = 0;
      activePlayers.forEach(p => { p.hasPlayed = false; });

      enterPickingPhase(room);
    }
  });

  socket.on("pick_representative", ({ roomCode, targetPlayerId }) => {
    const room = rooms.get(roomCode);
    if (!room || room.mode !== "team" || room.status !== "picking") return;

    const target = room.players.find(p => p.id === targetPlayerId && p.role === "player" && !p.hasPlayed);
    if (!target) return;

    const teamNum = target.team;
    const isTeamCaptain = room.teams[teamNum].captainId === socket.id;
    const isHost = room.hostId === socket.id;
    if (!isTeamCaptain && !isHost) {
      socket.emit("room_error", { message: "Chỉ đội trưởng đội này (hoặc chủ phòng) mới có quyền cử đại diện!" });
      return;
    }

    room.picks[teamNum] = target.id;
    io.to(room.code).emit("room_updated", { room: getRoomSummary(room) });

    if (room.picks[1] && room.picks[2]) {
      startDuelBetweenFighters(room, room.picks[1], room.picks[2]);
    }
  });

  socket.on("proceed_next_pick", ({ roomCode }) => {
    const room = rooms.get(roomCode);
    if (!room || room.mode !== "team" || room.status !== "match_intermission") return;
    if (room.hostId !== socket.id) return;
    enterPickingPhase(room);
  });

  socket.on("submit_answer", ({ roomCode, choiceIdx }) => {
    const room = rooms.get(roomCode);
    if (!room || !room.roundActive) return;
    if (socket.id !== room.activeFighters[1] && socket.id !== room.activeFighters[2]) return;

    const player = room.players.find(p => p.id === socket.id);
    if (!player || player.locked) return;

    const q = room.questions[room.currentIndex];
    const elapsed = Math.max(10, Date.now() - room.roundStartTime);
    player.attempts += 1;

    if (Number(choiceIdx) === q.answer) {
      player.score += 1;
      player.streak += 1;
      player.times.push(elapsed);
      player.correctCount += 1;

      const oppId = socket.id === room.activeFighters[1] ? room.activeFighters[2] : room.activeFighters[1];
      const opp = room.players.find(p => p.id === oppId);
      if (opp) opp.streak = 0;

      finishRound(room, player, elapsed);
    } else {
      player.locked = true;
      player.streak = 0;
      io.to(room.code).emit("player_locked", {
        playerId: player.id,
        team: player.team,
        name: player.name,
        choiceIdx: Number(choiceIdx)
      });

      const f1 = room.players.find(p => p.id === room.activeFighters[1]);
      const f2 = room.players.find(p => p.id === room.activeFighters[2]);
      if ((!f1 || f1.locked) && (!f2 || f2.locked)) {
        finishRound(room, null, elapsed);
      }
    }
  });

  socket.on("next_question", ({ roomCode }) => {
    const room = rooms.get(roomCode);
    if (!room || room.hostId !== socket.id || room.status !== "playing" || room.roundActive) return;
    advanceMatch(room);
  });

  socket.on("return_to_lobby", ({ roomCode }) => {
    const room = rooms.get(roomCode);
    if (!room || room.hostId !== socket.id) return;
    clearRoomTimers(room);
    room.status = "waiting";
    room.roundActive = false;
    room.picks = { 1: null, 2: null };
    room.activeFighters = { 1: null, 2: null };
    room.players.forEach(p => { p.hasPlayed = false; p.score = 0; p.streak = 0; });
    io.to(room.code).emit("back_to_waiting", { room: getRoomSummary(room) });
  });

  socket.on("rematch_solo", ({ roomCode }) => {
    const room = rooms.get(roomCode);
    if (!room || room.mode !== "solo") return;
    const activePlayers = getActivePlayers(room);
    if (activePlayers.length !== 2) return;
    const p1 = activePlayers.find(p => p.team === 1) || activePlayers[0];
    const p2 = activePlayers.find(p => p.id !== p1.id);
    startDuelBetweenFighters(room, p1.id, p2.id);
  });

  socket.on("disconnect", () => {
    const code = socket.data.roomCode;
    if (!code) return;
    const room = rooms.get(code);
    if (!room) return;

    const leaving = room.players.find(p => p.id === socket.id);
    room.players = room.players.filter(p => p.id !== socket.id);

    if (room.players.length === 0) {
      clearRoomTimers(room);
      rooms.delete(code);
      return;
    }

    if (room.hostId === socket.id) {
      room.hostId = room.players[0].id;
    }
    assignCaptains(room);

    pushSystemChat(room, `${leaving ? leaving.name : "Một người chơi"} đã rời phòng.`);

    const wasActiveFighter = room.activeFighters[1] === socket.id || room.activeFighters[2] === socket.id;
    if (room.status === "playing" && wasActiveFighter) {
      clearRoomTimers(room);
      room.status = "waiting";
      room.roundActive = false;
      room.players.forEach(p => { p.hasPlayed = false; });
      io.to(code).emit("player_disconnected_reset", {
        leftName: leaving ? leaving.name : "Một người chơi",
        room: getRoomSummary(room)
      });
      return;
    }

    if (room.status === "picking") {
      if (room.picks[1] === socket.id) room.picks[1] = null;
      if (room.picks[2] === socket.id) room.picks[2] = null;
    }

    io.to(code).emit("player_left_notice", {
      leftName: leaving ? leaving.name : "Một người chơi",
      room: getRoomSummary(room)
    });
  });
});

// ==================== START SERVER ====================
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`\n🚀 Polymer Duel Online v3 (Chat + Khán giả + Tùy chọn câu hỏi) đang chạy tại:`);
  console.log(`   • Trên máy này:   http://localhost:${PORT}`);
  const nets = os.networkInterfaces();
  for (const name of Object.keys(nets)) {
    for (const net of nets[name] || []) {
      if (net.family === "IPv4" && !net.internal) {
        console.log(`   • Cùng Wi-Fi/LAN: http://${net.address}:${PORT}`);
      }
    }
  }
  console.log("");
});
