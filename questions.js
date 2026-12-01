// Ngân hàng 132 câu hỏi trắc nghiệm chương Polymer — Hoá học 12
const QUESTION_BANK = [
  // --- ĐẠI CƯƠNG POLYMER (10 câu) ---
  {
    id: 1,
    topic: "general",
    topicLabel: "Đại cương Polymer",
    q: "Polymer là những hợp chất có phân tử khối rất lớn do nhiều đơn vị nhỏ liên kết với nhau tạo nên. Các đơn vị nhỏ đó được gọi là gì?",
    options: ["Mắt xích", "Nguyên tử", "Gốc tự do", "Phân tử khí"],
    answer: 0,
    explain: "Các đơn vị nhỏ lặp đi lặp lại trong mạch polymer gọi là mắt xích; các phân tử nhỏ ban đầu tham gia phản ứng tạo polymer gọi là monomer."
  },
  {
    id: 2,
    topic: "general",
    topicLabel: "Đại cương Polymer",
    q: "Trong công thức của polyethylene (-CH<sub>2</sub>-CH<sub>2</sub>-)<sub>n</sub>, đại lượng n được gọi là gì?",
    options: ["Số nguyên tử carbon", "Hệ số polymer hoá", "Hóa trị của monomer", "Chỉ số khúc xạ"],
    answer: 1,
    explain: "n là hệ số polymer hóa (hay độ polymer hóa), biểu thị số mắt xích trung bình trong một phân tử polymer."
  },
  {
    id: 3,
    topic: "general",
    topicLabel: "Đại cương Polymer",
    q: "Điều kiện cần về cấu tạo của monomer để có thể tham gia phản ứng trùng hợp là gì?",
    options: ["Có ít nhất 2 nhóm -OH", "Có liên kết bội (C=C...) hoặc vòng kém bền", "Phải là chất rắn ở nhiệt độ thường", "Phải chứa nguyên tố nitrogen"],
    answer: 1,
    explain: "Monomer tham gia phản ứng trùng hợp phải có liên kết bội (như C=C) hoặc vòng kém bền có thể mở vòng (như caprolactam)."
  },
  {
    id: 4,
    topic: "general",
    topicLabel: "Đại cương Polymer",
    q: "Điều kiện cần về cấu tạo của monomer để tham gia phản ứng trùng ngưng là gì?",
    options: ["Chỉ cần có 1 liên kết đôi C=C", "Có ít nhất 2 nhóm chức có khả năng phản ứng", "Phải là hydrocarbon no", "Không chứa nguyên tố oxygen"],
    answer: 1,
    explain: "Phản ứng trùng ngưng đòi hỏi monomer có ít nhất 2 nhóm chức có khả năng phản ứng tạo liên kết và giải phóng phân tử nhỏ (thường là H2O)."
  },
  {
    id: 5,
    topic: "general",
    topicLabel: "Đại cương Polymer",
    q: "Polymer nào sau đây thuộc loại polymer thiên nhiên?",
    options: ["Polyethylene (PE)", "Poly(vinyl chloride) (PVC)", "Cellulose", "Nylon-6,6"],
    answer: 2,
    explain: "Cellulose (có trong bông, gỗ, đay) là polymer thiên nhiên; PE, PVC và nylon-6,6 đều là polymer tổng hợp."
  },
  {
    id: 6,
    topic: "general",
    topicLabel: "Đại cương Polymer",
    q: "Polymer nào sau đây có cấu trúc mạch phân nhánh?",
    options: ["Amylopectin", "Amylose", "Polyethylene (PE)", "Cao su lưu hoá"],
    answer: 0,
    explain: "Amylopectin (thành phần chính của tinh bột) và glycogen có mạch phân nhánh; amylose và PE mạch không nhánh; cao su lưu hoá có mạng không gian."
  },
  {
    id: 7,
    topic: "general",
    topicLabel: "Đại cương Polymer",
    q: "Polymer nào sau đây có cấu trúc mạng không gian?",
    options: ["Tinh bột (amylose)", "Poly(vinyl chloride)", "Cao su lưu hoá", "Cellulose"],
    answer: 2,
    explain: "Cao su lưu hoá (có các cầu nối -S-S-) và nhựa bakelite có cấu trúc mạng không gian bền vững."
  },
  {
    id: 8,
    topic: "general",
    topicLabel: "Đại cương Polymer",
    q: "Phản ứng thuỷ phân tinh bột hoặc cellulose trong môi trường acid thuộc loại phản ứng nào của polymer?",
    options: ["Phản ứng cắt mạch polymer", "Phản ứng tăng mạch polymer", "Phản ứng giữ nguyên mạch", "Phản ứng trùng hợp"],
    answer: 0,
    explain: "Thuỷ phân tinh bột/cellulose cắt đứt liên kết glycoside tạo glucose, làm giảm chiều dài mạch nên là phản ứng cắt mạch polymer."
  },
  {
    id: 9,
    topic: "general",
    topicLabel: "Đại cương Polymer",
    q: "Phản ứng thuỷ phân poly(vinyl acetate) trong dung dịch NaOH tạo poly(vinyl alcohol) thuộc loại phản ứng nào?",
    options: ["Phản ứng cắt mạch", "Phản ứng giữ nguyên mạch", "Phản ứng khâu mạch", "Phản ứng trùng ngưng"],
    answer: 1,
    explain: "Phản ứng chỉ chuyển nhóm chức ester (-OCOCH3) thành nhóm -OH mà không làm thay đổi mạch chính carbon, gọi là phản ứng giữ nguyên mạch."
  },
  {
    id: 10,
    topic: "general",
    topicLabel: "Đại cương Polymer",
    q: "Phát biểu nào sau đây ĐÚNG về tính chất vật lý chung của hầu hết các polymer?",
    options: ["Là chất lỏng, dễ bay hơi", "Có nhiệt độ nóng chảy xác định rất rõ", "Là chất rắn, không bay hơi, không có nhiệt độ nóng chảy xác định", "Tan rất tốt trong nước lạnh"],
    answer: 2,
    explain: "Polymer là hỗn hợp các phân tử có hệ số n khác nhau nên hầu hết là chất rắn, không bay hơi và nóng chảy trong một khoảng nhiệt độ rộng."
  },

  // --- CHẤT DẺO & VẬT LIỆU (11 câu) ---
  {
    id: 11,
    topic: "plastic",
    topicLabel: "Chất dẻo & Vật liệu",
    q: "Polyethylene (PE) dùng làm túi nilon, màng bọc thực phẩm được điều chế bằng phản ứng trùng hợp monomer nào?",
    options: ["Ethylene (CH<sub>2</sub>=CH<sub>2</sub>)", "Propylene (CH<sub>2</sub>=CH-CH<sub>3</sub>)", "Acetylene (CH≡CH)", "Ethane (CH<sub>3</sub>-CH<sub>3</sub>)"],
    answer: 0,
    explain: "Trùng hợp ethylene (CH2=CH2) ở nhiệt độ, áp suất và xúc tác thích hợp thu được polyethylene (PE)."
  },
  {
    id: 12,
    topic: "plastic",
    topicLabel: "Chất dẻo & Vật liệu",
    q: "Công thức cấu tạo mắt xích của Poly(vinyl chloride) (PVC) là gì?",
    options: ["-CH<sub>2</sub>-CH<sub>2</sub>-", "-CH<sub>2</sub>-CH(Cl)-", "-CH<sub>2</sub>-CH(CH<sub>3</sub>)-", "-CF<sub>2</sub>-CF<sub>2</sub>-"],
    answer: 1,
    explain: "PVC được trùng hợp từ vinyl chloride (CH2=CH-Cl), tạo nên mắt xích -CH2-CH(Cl)-."
  },
  {
    id: 13,
    topic: "plastic",
    topicLabel: "Chất dẻo & Vật liệu",
    q: "Polypropylene (PP) có độ bền cơ học cao, chịu nhiệt tốt hơn PE, được tổng hợp từ monomer nào?",
    options: ["Ethylene", "Propylene", "Buta-1,3-diene", "Styrene"],
    answer: 1,
    explain: "Trùng hợp propylene (CH2=CH-CH3) tạo thành polypropylene (PP), thường dùng làm hộp đựng thực phẩm chịu nhiệt."
  },
  {
    id: 14,
    topic: "plastic",
    topicLabel: "Chất dẻo & Vật liệu",
    q: "Polystyrene (PS) dùng làm hộp xốp, vỏ thiết bị điện tử được trùng hợp từ chất nào?",
    options: ["Vinylbenzene (Styrene)", "Vinyl acetate", "Methyl methacrylate", "Tetrafluoroethylene"],
    answer: 0,
    explain: "Styrene (C6H5-CH=CH2) trùng hợp tạo polystyrene (PS)."
  },
  {
    id: 15,
    topic: "plastic",
    topicLabel: "Chất dẻo & Vật liệu",
    q: "Poly(methyl methacrylate) (PMMA) trong suốt, truyền sáng tốt, dùng làm thuỷ tinh hữu cơ được điều chế từ monomer nào?",
    options: ["Methyl acrylate", "Methyl methacrylate", "Vinyl acetate", "Acrylic acid"],
    answer: 1,
    explain: "Trùng hợp methyl methacrylate (CH2=C(CH3)-COOCH3) tạo PMMA (thuỷ tinh hữu cơ Plexiglas)."
  },
  {
    id: 16,
    topic: "plastic",
    topicLabel: "Chất dẻo & Vật liệu",
    q: "Polymer nào sau đây bền nhiệt, bền hoá chất rất cao, thường dùng để tráng lớp chống dính trên chảo?",
    options: ["Polystyrene (PS)", "Poly(tetrafluoroethylene) (Teflon)", "Poly(vinyl chloride) (PVC)", "Polypropylene (PP)"],
    answer: 1,
    explain: "Teflon (-CF2-CF2-)n có liên kết C-F rất bền, chịu nhiệt và chống dính vượt trội."
  },
  {
    id: 17,
    topic: "plastic",
    topicLabel: "Chất dẻo & Vật liệu",
    q: "Polymer nào sau đây được điều chế bằng phản ứng trùng ngưng?",
    options: ["Polyethylene (PE)", "Poly(vinyl chloride) (PVC)", "Poly(phenol-formaldehyde) (PPF)", "Polystyrene (PS)"],
    answer: 2,
    explain: "PPF (nhựa novolac, bakelite) được điều chế bằng phản ứng trùng ngưng giữa phenol và formaldehyde; PE, PVC, PS đều là trùng hợp."
  },
  {
    id: 18,
    topic: "plastic",
    topicLabel: "Chất dẻo & Vật liệu",
    q: "Đặc điểm nổi bật của chất dẻo nhiệt dẻo (như PE, PP, PVC) là gì?",
    options: ["Không nóng chảy khi đun nóng", "Nóng chảy khi đun nóng, đóng rắn khi nguội và tái chế được", "Luôn có cấu trúc mạng không gian", "Chỉ tan trong nước sôi"],
    answer: 1,
    explain: "Nhựa nhiệt dẻo có mạch không phân nhánh/ít nhánh, mềm chảy khi đun nóng và đóng rắn lại khi nguội nên có thể tái chế."
  },
  {
    id: 19,
    topic: "plastic",
    topicLabel: "Chất dẻo & Vật liệu",
    q: "Vật liệu composite thường được cấu tạo từ hai thành phần chính nào?",
    options: ["Vật liệu nền và vật liệu cốt", "Kim loại kiềm và muối ăn", "Nước cất và tinh bột", "Khí hiếm và dung môi hữu cơ"],
    answer: 0,
    explain: "Composite gồm vật liệu nền (thường là polymer) liên kết với vật liệu cốt (sợi thuỷ tinh, sợi carbon, bột gỗ...) giúp tăng độ bền."
  },
  {
    id: 20,
    topic: "plastic",
    topicLabel: "Chất dẻo & Vật liệu",
    q: "Keo dán epoxy (keo 2 thành phần) có độ kết dính rất cao gồm nhựa epoxy và thành phần thứ hai là gì?",
    options: ["Nước vôi trong", "Chất đóng rắn (thường là amine)", "Khí CO<sub>2</sub>", "Dầu khoáng"],
    answer: 1,
    explain: "Khi trộn nhựa epoxy với chất đóng rắn (amine), phản ứng tạo mạng lưới không gian giúp keo đông cứng và bám dính cực chắc."
  },
  {
    id: 21,
    topic: "plastic",
    topicLabel: "Chất dẻo & Vật liệu",
    q: "Ký hiệu tái chế nhựa số 1 (PET) thường in dưới đáy chai nước khoáng là viết tắt của polymer nào?",
    options: ["Polyethylene thường", "Poly(ethylene terephthalate)", "Polypropylene tổng hợp", "Polystyrene tinh khiết"],
    answer: 1,
    explain: "PET là viết tắt của Poly(ethylene terephthalate), thuộc nhóm polyester, rất phổ biến để sản xuất chai nước uống."
  },

  // --- TƠ & CAO SU (11 câu) ---
  {
    id: 22,
    topic: "fiber",
    topicLabel: "Tơ & Cao su",
    q: "Nylon-6,6 được tổng hợp bằng phản ứng trùng ngưng giữa hai monomer nào?",
    options: ["Hexamethylenediamine và adipic acid", "Ethylene và styrene", "Caprolactam và nước", "Acrylonitrile và buta-1,3-diene"],
    answer: 0,
    explain: "Nylon-6,6 (6 carbon mỗi monomer) tạo thành từ phản ứng trùng ngưng hexamethylenediamine và adipic acid."
  },
  {
    id: 23,
    topic: "fiber",
    topicLabel: "Tơ & Cao su",
    q: "Tơ nitron (olon) dai, giữ nhiệt tốt dùng dệt áo len ấm được điều chế bằng phản ứng trùng hợp monomer nào?",
    options: ["Vinyl chloride", "Acrylonitrile (CH<sub>2</sub>=CH-CN)", "Styrene", "Isoprene"],
    answer: 1,
    explain: "Trùng hợp acrylonitrile (vinyl cyanide, CH2=CH-CN) tạo polyacrylonitrile, dùng kéo sợi thành tơ nitron (olon)."
  },
  {
    id: 24,
    topic: "fiber",
    topicLabel: "Tơ & Cao su",
    q: "Cặp tơ nào sau đây đều thuộc loại tơ bán tổng hợp (tơ nhân tạo)?",
    options: ["Tơ tằm và bông", "Tơ visco và tơ cellulose acetate", "Nylon-6,6 và tơ nitron", "Tơ capron và len"],
    answer: 1,
    explain: "Tơ visco và tơ cellulose acetate được chế biến hoá học từ polymer thiên nhiên (cellulose) nên gọi là tơ bán tổng hợp."
  },
  {
    id: 25,
    topic: "fiber",
    topicLabel: "Tơ & Cao su",
    q: "Loại tơ nào sau đây có nguồn gốc thiên nhiên từ động vật (chứa liên kết peptide -CO-NH-)?",
    options: ["Tơ tằm", "Tơ visco", "Tơ nitron", "Tơ capron"],
    answer: 0,
    explain: "Tơ tằm (và len lông cừu) là tơ thiên nhiên có bản chất protein nên chứa các liên kết peptide -CO-NH-."
  },
  {
    id: 26,
    topic: "fiber",
    topicLabel: "Tơ & Cao su",
    q: "Loại tơ nào sau đây thuộc nhóm tơ polyamide?",
    options: ["Tơ nitron", "Tơ visco", "Nylon-6,6", "Tơ lapsan"],
    answer: 2,
    explain: "Nylon-6,6 và capron (nylon-6) chứa nhiều nhóm amide (-CO-NH-) trong mạch nên thuộc nhóm tơ polyamide."
  },
  {
    id: 27,
    topic: "fiber",
    topicLabel: "Tơ & Cao su",
    q: "Tơ capron (nylon-6) có thể được điều chế bằng phản ứng trùng hợp mở vòng chất nào sau đây?",
    options: ["Caprolactam", "Adipic acid", "Acrylonitrile", "Vinyl acetate"],
    answer: 0,
    explain: "Tơ capron (-NH-(CH2)5-CO-)n được điều chế bằng trùng hợp mở vòng caprolactam hoặc trùng ngưng ε-aminocaproic acid."
  },
  {
    id: 28,
    topic: "fiber",
    topicLabel: "Tơ & Cao su",
    q: "Cao su thiên nhiên có thành phần chính là polymer của monomer nào?",
    options: ["Buta-1,3-diene", "Isoprene (2-methylbuta-1,3-diene)", "Chloroprene", "Ethylene"],
    answer: 1,
    explain: "Cao su thiên nhiên là cis-1,4-polyisoprene, gồm các mắt xích isoprene (-CH2-C(CH3)=CH-CH2-)n."
  },
  {
    id: 29,
    topic: "fiber",
    topicLabel: "Tơ & Cao su",
    q: "Cao su buna được tổng hợp bằng phản ứng trùng hợp monomer nào (xúc tác Na)?",
    options: ["Buta-1,3-diene", "Isoprene", "Propylene", "Styrene"],
    answer: 0,
    explain: "Trùng hợp buta-1,3-diene (CH2=CH-CH=CH2) với xúc tác Na tạo cao su buna."
  },
  {
    id: 30,
    topic: "fiber",
    topicLabel: "Tơ & Cao su",
    q: "Cao su buna-S có tính đàn hồi cao, dùng làm lốp xe được tổng hợp bằng đồng trùng hợp buta-1,3-diene với chất nào?",
    options: ["Lưu huỳnh (S)", "Styrene", "Acrylonitrile", "Chloroprene"],
    answer: 1,
    explain: "Chữ S trong buna-S là viết tắt của Styrene (đồng trùng hợp buta-1,3-diene và styrene), không phải lưu huỳnh!"
  },
  {
    id: 31,
    topic: "fiber",
    topicLabel: "Tơ & Cao su",
    q: "Cao su buna-N có tính chống dầu rất tốt được tổng hợp bằng đồng trùng hợp buta-1,3-diene với chất nào?",
    options: ["Acrylonitrile", "Khí Nitrogen (N<sub>2</sub>)", "Aniline", "Methylamine"],
    answer: 0,
    explain: "Cao su buna-N được điều chế bằng đồng trùng hợp buta-1,3-diene với acrylonitrile (CH2=CH-CN)."
  },
  {
    id: 32,
    topic: "fiber",
    topicLabel: "Tơ & Cao su",
    q: "Quá trình lưu hoá cao su (đun cao su với lưu huỳnh) tạo ra các cầu nối -S-S- thuộc loại phản ứng nào?",
    options: ["Phản ứng cắt mạch polymer", "Phản ứng tăng mạch (khâu mạch) polymer", "Phản ứng giữ nguyên mạch", "Phản ứng xà phòng hoá"],
    answer: 1,
    explain: "Lưu hoá cao su tạo cầu nối disulfide (-S-S-) nối các mạch cao su thành mạng không gian, là phản ứng tăng mạch (khâu mạch)."
  },
  {
    id: 33,
    topic: "general",
    topicLabel: "Đại cương Polymer",
    q: "Khi gọi tên polymer từ monomer có tên gồm hai từ trở lên (như vinyl chloride), cách viết nào sau đây đúng quy tắc danh pháp?",
    options: ["Poly(vinyl chloride)", "Poly vinyl chloride", "Polyvinylchloride", "Poly-vinyl-chloride"],
    answer: 0,
    explain: "Nếu tên monomer gồm từ hai từ trở lên hoặc có nhóm thế, phải đặt tên monomer trong dấu ngoặc đơn sau tiền tố 'poly'."
  },
  {
    id: 34,
    topic: "general",
    topicLabel: "Đại cương Polymer",
    q: "Chất nào sau đây KHÔNG phải là polymer?",
    options: ["Tinh bột", "Saccharose", "Cellulose", "Polyethylene"],
    answer: 1,
    explain: "Saccharose (C12H22O11, M = 342) là disaccharide có phân tử khối nhỏ, không phải polymer."
  },
  {
    id: 35,
    topic: "general",
    topicLabel: "Đại cương Polymer",
    q: "Polymer nào sau đây thuộc loại polymer tổng hợp?",
    options: ["Tinh bột", "Tơ tằm", "Polystyrene (PS)", "Cao su thiên nhiên"],
    answer: 2,
    explain: "Polystyrene được tổng hợp hoàn toàn bằng phương pháp hóa học từ monomer styrene; các chất còn lại là polymer thiên nhiên."
  },
  {
    id: 36,
    topic: "general",
    topicLabel: "Đại cương Polymer",
    q: "Polymer nào sau đây thuộc loại polymer bán tổng hợp (nhân tạo)?",
    options: ["Tơ visco", "Nylon-6,6", "Polypropylene", "Tơ nitron"],
    answer: 0,
    explain: "Tơ visco được chế biến hóa học từ cellulose thiên nhiên nên thuộc loại polymer bán tổng hợp."
  },
  {
    id: 37,
    topic: "general",
    topicLabel: "Đại cương Polymer",
    q: "Nhóm polymer nào sau đây đều có cấu trúc mạch KHÔNG phân nhánh?",
    options: ["Amylose, PE, PVC, cellulose", "Amylopectin, glycogen, PE", "Cao su lưu hoá, nhựa bakelite, PVC", "Amylopectin, cao su lưu hoá, cellulose"],
    answer: 0,
    explain: "Amylose, PE, PVC và cellulose đều có mạch không phân nhánh; amylopectin/glycogen phân nhánh; cao su lưu hoá/bakelite mạng không gian."
  },
  {
    id: 38,
    topic: "general",
    topicLabel: "Đại cương Polymer",
    q: "Ngoài amylopectin, polymer thiên nhiên nào sau đây cũng có cấu trúc mạch phân nhánh?",
    options: ["Cellulose", "Glycogen", "Amylose", "Tơ tằm"],
    answer: 1,
    explain: "Glycogen (tinh bột động vật) có cấu trúc mạch phân nhánh tương tự amylopectin nhưng phân nhánh dày đặc hơn."
  },
  {
    id: 39,
    topic: "general",
    topicLabel: "Đại cương Polymer",
    q: "Phản ứng kết hợp nhiều phân tử nhỏ (monomer) giống nhau hoặc tương tự nhau thành phân tử rất lớn (polymer) mà KHÔNG giải phóng phân tử nhỏ là phản ứng gì?",
    options: ["Phản ứng trùng ngưng", "Phản ứng trùng hợp", "Phản ứng thủy phân", "Phản ứng este hóa"],
    answer: 1,
    explain: "Phản ứng trùng hợp không giải phóng phân tử nhỏ, thành phần nguyên tố của mắt xích giống hệt monomer."
  },
  {
    id: 40,
    topic: "general",
    topicLabel: "Đại cương Polymer",
    q: "Trong phản ứng trùng ngưng, ngoài polymer tạo thành còn thường giải phóng phân tử nhỏ nào sau đây?",
    options: ["H<sub>2</sub>O", "O<sub>2</sub>", "N<sub>2</sub>", "CH<sub>4</sub>"],
    answer: 0,
    explain: "Phản ứng trùng ngưng giữa các nhóm chức (như -COOH và -OH hoặc -NH2) thường tách ra phân tử nhỏ H2O."
  },
  {
    id: 41,
    topic: "general",
    topicLabel: "Đại cương Polymer",
    q: "Dãy nào sau đây gồm các polymer ĐỀU được điều chế bằng phản ứng trùng hợp?",
    options: ["PE, PVC, PS, tơ nitron", "PE, nylon-6,6, PVC, PP", "Tơ lapsan, nylon-6,6, PPF", "Cellulose, PE, PS, cao su buna"],
    answer: 0,
    explain: "PE, PVC, PS và tơ nitron đều được tổng hợp bằng phản ứng trùng hợp từ các monomer có liên kết đôi C=C."
  },
  {
    id: 42,
    topic: "general",
    topicLabel: "Đại cương Polymer",
    q: "Dãy nào sau đây gồm các polymer ĐỀU được điều chế bằng phản ứng trùng ngưng?",
    options: ["Nylon-6,6, tơ lapsan (PET), nhựa PPF", "PE, PP, PVC", "Cao su buna, PS, PMMA", "Tơ nitron, Teflon, cao su isopren"],
    answer: 0,
    explain: "Nylon-6,6, PET (tơ lapsan) và poly(phenol-formaldehyde) (PPF) đều được điều chế bằng phản ứng trùng ngưng."
  },
  {
    id: 43,
    topic: "general",
    topicLabel: "Đại cương Polymer",
    q: "Phản ứng nhiệt phân polystyrene (PS) ở nhiệt độ cao thu lại monomer styrene thuộc loại phản ứng nào của polymer?",
    options: ["Phản ứng cắt mạch (giải trùng hợp)", "Phản ứng giữ nguyên mạch", "Phản ứng tăng mạch", "Phản ứng trùng ngưng"],
    answer: 0,
    explain: "Nhiệt phân PS (hoặc PMMA) cắt đứt mạch polymer thu lại monomer ban đầu, gọi là phản ứng cắt mạch (depolymer hóa)."
  },
  {
    id: 44,
    topic: "general",
    topicLabel: "Đại cương Polymer",
    q: "Phản ứng thủy phân tơ nylon-6,6 hoặc tơ capron trong dung dịch acid/kiềm đun nóng thuộc loại phản ứng nào?",
    options: ["Phản ứng cắt mạch polymer", "Phản ứng giữ nguyên mạch polymer", "Phản ứng tăng mạch polymer", "Phản ứng cộng hợp"],
    answer: 0,
    explain: "Các liên kết amide -CO-NH- trong mạch chính bị thủy phân đứt gãy làm cắt ngắn mạch polymer."
  },
  {
    id: 45,
    topic: "general",
    topicLabel: "Đại cương Polymer",
    q: "Phản ứng cộng HCl vào liên kết đôi C=C trong mạch cao su thiên nhiên (polyisoprene) thuộc loại phản ứng nào?",
    options: ["Phản ứng giữ nguyên mạch polymer", "Phản ứng cắt mạch polymer", "Phản ứng tăng mạch polymer", "Phản ứng trùng ngưng"],
    answer: 0,
    explain: "Phản ứng cộng vào liên kết đôi trong mạch không làm đứt mạch chính carbon nên là phản ứng giữ nguyên mạch."
  },
  {
    id: 46,
    topic: "general",
    topicLabel: "Đại cương Polymer",
    q: "Quá trình đun nóng nhựa rezol (mạch không nhánh) chuyển thành nhựa rezit (bakelite, mạng không gian) thuộc loại phản ứng nào?",
    options: ["Phản ứng tăng mạch (khâu mạch) polymer", "Phản ứng cắt mạch polymer", "Phản ứng giữ nguyên mạch polymer", "Phản ứng thủy phân"],
    answer: 0,
    explain: "Các mạch polymer liên kết ngang với nhau tạo mạng lưới không gian là phản ứng tăng mạch (khâu mạch)."
  },
  {
    id: 47,
    topic: "general",
    topicLabel: "Đại cương Polymer",
    q: "Vì sao hầu hết các polymer KHÔNG có nhiệt độ nóng chảy xác định mà nóng chảy trong một khoảng nhiệt độ rộng?",
    options: ["Vì polymer là hỗn hợp nhiều phân tử có hệ số polymer hóa n khác nhau", "Vì polymer luôn chứa tạp chất nước", "Vì polymer có khối lượng phân tử rất nhỏ", "Vì polymer dễ bay hơi ở nhiệt độ phòng"],
    answer: 0,
    explain: "Một mẫu polymer gồm nhiều đại phân tử có chiều dài mạch (hệ số n) khác nhau nên không nóng chảy ở một điểm nhiệt độ cố định."
  },
  {
    id: 48,
    topic: "general",
    topicLabel: "Đại cương Polymer",
    q: "Khối lượng phân tử của một mắt xích polyethylene (-CH<sub>2</sub>-CH<sub>2</sub>-) là bao nhiêu g/mol?",
    options: ["28", "42", "62,5", "104"],
    answer: 0,
    explain: "Mắt xích -CH2-CH2- có công thức C2H4 nên M = 2×12 + 4×1 = 28 g/mol."
  },
  {
    id: 49,
    topic: "general",
    topicLabel: "Đại cương Polymer",
    q: "Một mẫu polyethylene (PE) có khối lượng phân tử trung bình là 420 000 g/mol. Hệ số polymer hóa n của mẫu PE này là bao nhiêu?",
    options: ["15 000", "10 000", "12 000", "20 000"],
    answer: 0,
    explain: "n = 420 000 / 28 = 15 000 mắt xích."
  },
  {
    id: 50,
    topic: "general",
    topicLabel: "Đại cương Polymer",
    q: "Khối lượng phân tử của một mắt xích Poly(vinyl chloride) (-CH<sub>2</sub>-CHCl-) là bao nhiêu g/mol?",
    options: ["62,5", "53", "42", "100"],
    answer: 0,
    explain: "Mắt xích C2H3Cl có M = 24 + 3 + 35,5 = 62,5 g/mol."
  },
  {
    id: 51,
    topic: "general",
    topicLabel: "Đại cương Polymer",
    q: "Một mẫu PVC có phân tử khối trung bình là 625 000 g/mol. Hệ số polymer hóa trung bình của mẫu PVC đó là:",
    options: ["10 000", "5 000", "15 000", "25 000"],
    answer: 0,
    explain: "n = 625 000 / 62,5 = 10 000."
  },
  {
    id: 52,
    topic: "general",
    topicLabel: "Đại cương Polymer",
    q: "Khối lượng phân tử của một mắt xích polypropylene (-CH<sub>2</sub>-CH(CH<sub>3</sub>)-) là bao nhiêu g/mol?",
    options: ["42", "28", "56", "54"],
    answer: 0,
    explain: "Mắt xích C3H6 có M = 3×12 + 6×1 = 42 g/mol."
  },
  {
    id: 53,
    topic: "general",
    topicLabel: "Đại cương Polymer",
    q: "Một đoạn mạch cellulose có khối lượng phân tử trung bình là 1 620 000 g/mol. Số mắt xích glucose (C<sub>6</sub>H<sub>10</sub>O<sub>5</sub>) trong đoạn mạch đó là:",
    options: ["10 000", "9 000", "12 000", "8 000"],
    answer: 0,
    explain: "M mắt xích C6H10O5 = 162 g/mol → n = 1 620 000 / 162 = 10 000."
  },
  {
    id: 54,
    topic: "general",
    topicLabel: "Đại cương Polymer",
    q: "Polymer nào sau đây chỉ chứa hai nguyên tố carbon và hydrogen trong thành phần phân tử?",
    options: ["Polystyrene (PS)", "Poly(vinyl chloride) (PVC)", "Tơ nitron", "Nylon-6,6"],
    answer: 0,
    explain: "PS (-CH2-CH(C6H5)-)n chỉ gồm C và H; PVC có Cl; tơ nitron có N; nylon-6,6 có N và O."
  },
  {
    id: 55,
    topic: "general",
    topicLabel: "Đại cương Polymer",
    q: "Polymer nào sau đây có chứa nguyên tố nitrogen (N) trong thành phần phân tử?",
    options: ["Tơ nitron (olon)", "Polyethylene (PE)", "Cao su buna", "Thủy tinh hữu cơ (PMMA)"],
    answer: 0,
    explain: "Tơ nitron là polyacrylonitrile (-CH2-CH(CN)-)n có chứa nguyên tố nitrogen trong nhóm -CN."
  },
  {
    id: 56,
    topic: "general",
    topicLabel: "Đại cương Polymer",
    q: "Polymer nào sau đây có chứa nguyên tố fluorine (F) trong phân tử?",
    options: ["Teflon (PTFE)", "PVC", "PMMA", "Cao su chloroprene"],
    answer: 0,
    explain: "Teflon là poly(tetrafluoroethylene) (-CF2-CF2-)n chứa nguyên tố fluorine."
  },
  {
    id: 57,
    topic: "general",
    topicLabel: "Đại cương Polymer",
    q: "Polymer nào sau đây KHÔNG tan trong nước nhưng tan được trong một số dung môi hữu cơ như xăng, benzene tạo dung dịch nhớt?",
    options: ["Cao su thiên nhiên chưa lưu hoá", "Cao su lưu hoá", "Nhựa bakelite (rezit)", "Cellulose"],
    answer: 0,
    explain: "Cao su thiên nhiên chưa lưu hóa (mạch không nhánh) tan được trong xăng, benzene (dùng làm keo vá săm); cao su lưu hóa mạng không gian không tan."
  },
  {
    id: 58,
    topic: "general",
    topicLabel: "Đại cương Polymer",
    q: "Khái niệm 'đồng trùng hợp' dùng để chỉ quá trình nào sau đây?",
    options: ["Trùng hợp đồng thời từ hai hay nhiều loại monomer khác nhau", "Trùng ngưng hai loại amino acid giống nhau", "Thủy phân polymer trong môi trường kiềm", "Đun nóng polymer với lưu huỳnh"],
    answer: 0,
    explain: "Đồng trùng hợp là phản ứng trùng hợp kết hợp từ 2 loại monomer khác nhau trở lên (như buta-1,3-diene với styrene tạo cao su buna-S)."
  },
  {
    id: 59,
    topic: "general",
    topicLabel: "Đại cương Polymer",
    q: "Monomer nào sau đây có thể tham gia phản ứng trùng hợp tạo polymer?",
    options: ["CH<sub>2</sub>=CH-CH<sub>3</sub>", "CH<sub>3</sub>-CH<sub>2</sub>-CH<sub>3</sub>", "CH<sub>3</sub>-CH<sub>2</sub>-OH", "CH<sub>3</sub>-COOH"],
    answer: 0,
    explain: "Propylene (CH2=CH-CH3) có liên kết đôi C=C nên tham gia được phản ứng trùng hợp tạo PP."
  },
  {
    id: 60,
    topic: "general",
    topicLabel: "Đại cương Polymer",
    q: "Chất nào sau đây có thể tự tham gia phản ứng trùng ngưng tạo polymer?",
    options: ["H<sub>2</sub>N-(CH<sub>2</sub>)<sub>5</sub>-COOH (ε-aminocaproic acid)", "CH<sub>3</sub>-CH<sub>2</sub>-NH<sub>2</sub>", "CH<sub>3</sub>-COOH", "CH<sub>2</sub>=CH<sub>2</sub>"],
    answer: 0,
    explain: "ε-aminocaproic acid có đủ 2 nhóm chức -NH2 và -COOH nên tự trùng ngưng tạo nylon-6 (tơ capron)."
  },
  {
    id: 61,
    topic: "general",
    topicLabel: "Đại cương Polymer",
    q: "Tại sao nhựa mạng không gian (như nhựa bakelite, cao su lưu hoá) KHÔNG nóng chảy khi đun nóng mà bị phân hủy?",
    options: ["Vì các mạch polymer liên kết chặt chẽ bằng liên kết cộng hóa trị theo mọi hướng", "Vì chúng có phân tử khối quá nhỏ", "Vì chúng tan nhanh trong không khí", "Vì chúng không chứa nguyên tố carbon"],
    answer: 0,
    explain: "Cấu trúc mạng không gian có các liên kết ngang cộng hóa trị rất bền nên không thể trượt lên nhau để nóng chảy."
  },
  {
    id: 62,
    topic: "general",
    topicLabel: "Đại cương Polymer",
    q: "Phản ứng nào sau đây là phản ứng điều chế poly(vinyl alcohol) trong công nghiệp?",
    options: ["Thủy phân poly(vinyl acetate) trong môi trường kiềm", "Trùng hợp trực tiếp vinyl alcohol (CH<sub>2</sub>=CH-OH)", "Trùng ngưng ethanol", "Oxi hóa polyethylene"],
    answer: 0,
    explain: "Vinyl alcohol (CH2=CH-OH) không bền (chuyển thành acetaldehyde) nên phải điều chế poly(vinyl alcohol) bằng cách thủy phân poly(vinyl acetate)."
  },
  {
    id: 63,
    topic: "general",
    topicLabel: "Đại cương Polymer",
    q: "Khối lượng phân tử của một mắt xích polystyrene (-CH<sub>2</sub>-CH(C<sub>6</sub>H<sub>5</sub>)-) là bao nhiêu g/mol?",
    options: ["104", "100", "78", "92"],
    answer: 0,
    explain: "Mắt xích C8H8 có M = 8×12 + 8×1 = 104 g/mol."
  },
  {
    id: 64,
    topic: "general",
    topicLabel: "Đại cương Polymer",
    q: "Tơ nào sau đây có thể điều chế bằng CẢ phản ứng trùng hợp (mở vòng) lẫn phản ứng trùng ngưng?",
    options: ["Tơ capron (nylon-6)", "Tơ nitron", "Nylon-6,6", "Tơ visco"],
    answer: 0,
    explain: "Tơ capron có thể điều chế bằng trùng hợp mở vòng caprolactam hoặc trùng ngưng ε-aminocaproic acid."
  },
  {
    id: 65,
    topic: "general",
    topicLabel: "Đại cương Polymer",
    q: "Tính chất vật lý nào sau đây giúp nhiều polymer (như PVC, PE) được dùng làm vỏ bọc dây điện?",
    options: ["Tính cách điện tốt", "Tính dẫn điện cao", "Tính tan tốt trong nước", "Tính dễ cháy"],
    answer: 0,
    explain: "PE và PVC là các polymer cách điện rất tốt, bền cơ học nên phổ biến làm vỏ bọc dây cáp điện."
  },
  {
    id: 66,
    topic: "general",
    topicLabel: "Đại cương Polymer",
    q: "Độ polymer hóa n càng lớn thì tính chất của polymer thường thay đổi như thế nào?",
    options: ["Độ bền cơ học tăng và nhiệt độ nóng chảy thường tăng", "Polymer càng dễ bay hơi", "Polymer càng dễ tan trong nước lạnh", "Phân tử khối giảm dần"],
    answer: 0,
    explain: "Mạch polymer càng dài (n lớn), lực tương tác giữa các mạch càng mạnh nên độ bền cơ học thường tăng."
  },
  {
    id: 67,
    topic: "plastic",
    topicLabel: "Chất dẻo & Vật liệu",
    q: "Chất dẻo là những vật liệu polymer có tính chất đặc trưng nào sau đây?",
    options: ["Bị biến dạng dưới tác dụng của nhiệt, áp suất và giữ nguyên biến dạng đó khi thôi tác dụng", "Trở lại hình dạng ban đầu ngay khi thôi tác dụng lực", "Chỉ tồn tại ở dạng sợi mảnh song song", "Dẫn điện tốt như kim loại"],
    answer: 0,
    explain: "Tính dẻo là khả năng bị biến dạng khi chịu nhiệt/áp suất và vẫn giữ nguyên hình dạng mới khi thôi tác dụng."
  },
  {
    id: 68,
    topic: "plastic",
    topicLabel: "Chất dẻo & Vật liệu",
    q: "Ngoài thành phần chính là polymer, sản phẩm chất dẻo thường chứa thêm các chất phụ gia nào?",
    options: ["Chất hóa dẻo, chất độn, chất màu, chất ổn định nhiệt", "Chỉ gồm nước cất và muối ăn", "Lưu huỳnh với tỉ lệ 50%", "Khí hiếm argon và helium"],
    answer: 0,
    explain: "Phụ gia (hóa dẻo, độn, tạo màu, ổn định nhiệt/UV) giúp giảm giá thành và tăng tính năng cho sản phẩm chất dẻo."
  },
  {
    id: 69,
    topic: "plastic",
    topicLabel: "Chất dẻo & Vật liệu",
    q: "Polymer nào sau đây thuộc loại nhựa nhiệt rắn (không nóng chảy khi đun nóng, không thể tái chế)?",
    options: ["Poly(phenol-formaldehyde) (PPF / Bakelite)", "Polyethylene (PE)", "Polypropylene (PP)", "Polystyrene (PS)"],
    answer: 0,
    explain: "Nhựa PPF (bakelite) có cấu trúc mạng không gian nên là nhựa nhiệt rắn, bị phân hủy khi đun nóng mạnh."
  },
  {
    id: 70,
    topic: "plastic",
    topicLabel: "Chất dẻo & Vật liệu",
    q: "Thủy tinh hữu cơ (PMMA – Plexiglas) thường được ứng dụng làm kính máy bay, kính bảo hộ, đèn ô tô nhờ tính chất nào?",
    options: ["Trong suốt, truyền sáng tốt (trên 90%), nhẹ và khó vỡ hơn thủy tinh vô cơ", "Mềm dẻo như cao su", "Dẫn điện rất tốt", "Tan hoàn toàn trong nước nóng"],
    answer: 0,
    explain: "PMMA trong suốt, truyền ánh sáng tốt, nhẹ và bền va đập hơn thủy tinh silicat."
  },
  {
    id: 71,
    topic: "plastic",
    topicLabel: "Chất dẻo & Vật liệu",
    q: "Chất nào sau đây dùng làm chất độn giúp tăng độ cứng và giảm giá thành cho vật liệu composite nhựa?",
    options: ["Sợi thủy tinh, sợi carbon, bột gỗ hoặc bột đá", "Nước tinh khiết", "Khí oxygen", "Đường glucose"],
    answer: 0,
    explain: "Vật liệu cốt (sợi thủy tinh, sợi carbon, bột gỗ...) kết hợp với nền polymer tạo nên vật liệu composite siêu bền và nhẹ."
  },
  {
    id: 72,
    topic: "plastic",
    topicLabel: "Chất dẻo & Vật liệu",
    q: "Vật liệu composite nền polymer cốt sợi carbon thường được dùng chế tạo vỏ máy bay, vợt thể thao cao cấp vì ưu điểm nào?",
    options: ["Trọng lượng rất nhẹ nhưng độ bền cơ học và độ cứng cực cao", "Rất nặng để giữ thăng bằng", "Dễ bị gỉ sét khi gặp nước biển", "Nóng chảy ngay ở 50°C"],
    answer: 0,
    explain: "Composite sợi carbon kết hợp độ nhẹ của nền polymer và độ bền kéo/cứng vượt trội của sợi carbon."
  },
  {
    id: 73,
    topic: "plastic",
    topicLabel: "Chất dẻo & Vật liệu",
    q: "Nhựa vá săm (keo vá ruột xe) truyền thống là dung dịch keo của polymer nào hòa tan trong dung môi hữu cơ (xăng/toluene)?",
    options: ["Cao su thiên nhiên", "Nhựa bakelite", "Teflon", "Nylon-6,6"],
    answer: 0,
    explain: "Nhựa vá săm là dung dịch keo của cao su thiên nhiên trong xăng hoặc dung môi hữu cơ dễ bay hơi."
  },
  {
    id: 74,
    topic: "plastic",
    topicLabel: "Chất dẻo & Vật liệu",
    q: "Keo dán poly(urea-formaldehyde) được tổng hợp bằng phản ứng trùng ngưng giữa hai chất nào?",
    options: ["Urea ((NH<sub>2</sub>)<sub>2</sub>CO) và formaldehyde (HCHO)", "Phenol và ethylene", "Styrene và acrylonitrile", "Ethylene glycol và adipic acid"],
    answer: 0,
    explain: "Keo poly(urea-formaldehyde) tạo từ trùng ngưng urea với formaldehyde, dùng nhiều trong công nghiệp gỗ ép."
  },
  {
    id: 75,
    topic: "plastic",
    topicLabel: "Chất dẻo & Vật liệu",
    q: "Keo dán hồ tinh bột thuộc loại keo dán nào sau đây?",
    options: ["Keo dán tự nhiên", "Keo dán tổng hợp epoxy", "Vật liệu composite sợi carbon", "Nhựa nhiệt rắn"],
    answer: 0,
    explain: "Hồ tinh bột (từ tinh bột thiên nhiên) là loại keo dán tự nhiên dùng dán giấy, bìa."
  },
  {
    id: 76,
    topic: "plastic",
    topicLabel: "Chất dẻo & Vật liệu",
    q: "Ký hiệu nhựa số 2 (HDPE) trong tam giác tái chế (RIC) là viết tắt của loại polymer nào?",
    options: ["High-Density Polyethylene (Polyethylene mật độ cao)", "Low-Density Polyethylene", "Polystyrene", "Poly(vinyl chloride)"],
    answer: 0,
    explain: "HDPE là Polyethylene mật độ cao — cứng, trơ hóa học, an toàn cao và dễ tái chế nhất."
  },
  {
    id: 77,
    topic: "plastic",
    topicLabel: "Chất dẻo & Vật liệu",
    q: "Ký hiệu nhựa số 3 trong tam giác tái chế (RIC) tương ứng với loại nhựa nào sau đây?",
    options: ["PVC – Poly(vinyl chloride)", "PE – Polyethylene", "PP – Polypropylene", "PS – Polystyrene"],
    answer: 0,
    explain: "Số 3 là PVC (hoặc V), thường chứa chất hóa dẻo Phthalates nên cần tránh tiếp xúc đồ ăn nóng/dầu mỡ."
  },
  {
    id: 78,
    topic: "plastic",
    topicLabel: "Chất dẻo & Vật liệu",
    q: "Ký hiệu nhựa số 4 (LDPE) thường được dùng để sản xuất nhóm vật dụng nào sau đây?",
    options: ["Túi nylon đi chợ, màng bọc thực phẩm gia dụng, vỏ gói bánh kẹo", "Chai nước suối có gas", "Ống dẫn nước cứng", "Hộp xốp đựng cơm"],
    answer: 0,
    explain: "LDPE mềm, dẻo dai, trong mờ nên rất phổ biến làm túi nylon, màng bọc gia dụng và chai mềm bóp được."
  },
  {
    id: 79,
    topic: "plastic",
    topicLabel: "Chất dẻo & Vật liệu",
    q: "Loại nhựa mang ký hiệu số mấy được đánh giá AN TOÀN NHẤT cho thực phẩm và dùng được trong lò vi sóng (khi có nhãn Microwave Safe)?",
    options: ["Số 5 (PP – Polypropylene)", "Số 1 (PET)", "Số 3 (PVC)", "Số 6 (PS)"],
    answer: 0,
    explain: "Nhựa số 5 (PP) chịu nhiệt lên tới 130°C – 160°C, kháng dầu mỡ và an toàn nhất cho thực phẩm."
  },
  {
    id: 80,
    topic: "plastic",
    topicLabel: "Chất dẻo & Vật liệu",
    q: "Hộp xốp đựng cơm/xôi mang ký hiệu số 6 (PS) KHÔNG nên đựng đồ ăn nóng, chua hoặc nhiều dầu mỡ vì dễ giải phóng chất độc nào?",
    options: ["Monomer styrene", "Kim loại nặng antimony", "Khí oxygen", "Muối ăn NaCl"],
    answer: 0,
    explain: "Ở nhiệt độ trên 70°C hoặc khi gặp axit/dầu mỡ nóng, nhựa PS giải phóng monomer styrene gây hại thần kinh, gan."
  },
  {
    id: 81,
    topic: "plastic",
    topicLabel: "Chất dẻo & Vật liệu",
    q: "Bình nước 20L làm từ nhựa Polycarbonate (PC – thuộc nhóm số 7) có nguy cơ thôi nhiễm hóa chất gây rối loạn nội tiết nào khi trầy xước hoặc gặp nước nóng?",
    options: ["BPA (Bisphenol A)", "Phthalates", "Styrene", "Chlorine"],
    answer: 0,
    explain: "Nhựa PC có chứa BPA (Bisphenol A), vì vậy nên ưu tiên chọn bình nước có nhãn 'BPA Free'."
  },
  {
    id: 82,
    topic: "plastic",
    topicLabel: "Chất dẻo & Vật liệu",
    q: "Chất phụ gia nào thường được thêm vào nhựa PVC (số 3) để làm mềm dẻo nhưng lại gây hại cho hệ nội tiết?",
    options: ["Phthalates", "Antimony", "Cellulose", "Glucose"],
    answer: 0,
    explain: "Phthalates là chất hóa dẻo phổ biến trong PVC mềm, có thể thôi nhiễm vào thực phẩm nhiều dầu mỡ/nóng."
  },
  {
    id: 83,
    topic: "plastic",
    topicLabel: "Chất dẻo & Vật liệu",
    q: "Nhựa sinh học PLA (Poly(lactic acid)) thuộc nhóm số 7 được sản xuất từ nguồn nguyên liệu nào?",
    options: ["Tinh bột ngô, sắn (nguồn thực vật tái tạo)", "Dầu mỏ thô", "Than đá", "Quặng sắt"],
    answer: 0,
    explain: "PLA được tổng hợp từ lactic acid lên men từ tinh bột ngô, sắn và có khả năng phân hủy sinh học."
  },
  {
    id: 84,
    topic: "plastic",
    topicLabel: "Chất dẻo & Vật liệu",
    q: "Vì sao chai nhựa PET (số 1) được khuyến cáo chỉ nên dùng một lần và không đựng nước nóng trên 70°C?",
    options: ["Dễ biến dạng, tạo vết xước tích tụ vi khuẩn và có nguy cơ thôi nhiễm kim loại nặng antimony", "Vì PET tan ngay trong nước lạnh", "Vì PET tự bốc cháy ở 50°C", "Vì PET chứa nhiều lưu huỳnh"],
    answer: 0,
    explain: "Nhựa PET chịu nhiệt kém (>70°C biến dạng), dễ trầy xước giữ vi khuẩn và thôi nhiễm antimony nếu tái sử dụng nhiều lần."
  },
  {
    id: 85,
    topic: "plastic",
    topicLabel: "Chất dẻo & Vật liệu",
    q: "Trong bộ nguyên tắc 3R xử lý rác thải nhựa, 3 chữ R là viết tắt của những từ nào?",
    options: ["Reduce (Giảm thiểu) – Reuse (Tái sử dụng) – Recycle (Tái chế)", "Remove – Repair – Return", "React – Recover – Replace", "Read – Record – Report"],
    answer: 0,
    explain: "3R gồm Reduce (Tiết giảm – ưu tiên hàng đầu), Reuse (Tái sử dụng) và Recycle (Tái chế)."
  },
  {
    id: 86,
    topic: "plastic",
    topicLabel: "Chất dẻo & Vật liệu",
    q: "Hành động tận dụng vỏ chai nhựa PET đã rửa sạch để làm chậu cây, ống đựng bút hoặc tên lửa nước STEM được gọi là gì?",
    options: ["Upcycling (Tái sử dụng sáng tạo)", "Nhiệt phân hóa học", "Phân hủy sinh học", "Lưu hóa polymer"],
    answer: 0,
    explain: "Chuyển đổi công năng vỏ chai nhựa thành đồ dùng không tiếp xúc thực phẩm là Upcycling."
  },
  {
    id: 87,
    topic: "plastic",
    topicLabel: "Chất dẻo & Vật liệu",
    q: "Khi đốt cháy rác thải nhựa PVC ngoài trời, khí độc nào sinh ra gây ô nhiễm không khí và mưa acid?",
    options: ["Khí HCl (và có thể sinh dioxin)", "Khí O<sub>2</sub>", "Khí N<sub>2</sub>", "Khí H<sub>2</sub>"],
    answer: 0,
    explain: "PVC chứa nguyên tố Cl nên khi đốt cháy sinh ra khí HCl ăn mòn, độc hại và nguy cơ tạo dioxin."
  },
  {
    id: 88,
    topic: "plastic",
    topicLabel: "Chất dẻo & Vật liệu",
    q: "Vì sao rác thải nhựa tổng hợp truyền thống (PE, PP, PVC, PS) tồn tại hàng trăm năm trong tự nhiên?",
    options: ["Mạch carbon rất bền vững, vi sinh vật không thể phân hủy sinh học nhanh", "Vì nhựa nặng hơn đá nên chìm sâu", "Vì nhựa phản ứng với nước tạo kim loại", "Vì nhựa không thể cắt nhỏ"],
    answer: 0,
    explain: "Liên kết C–C không phân cực trong mạch polymer tổng hợp rất bền trước enzyme của vi sinh vật."
  },
  {
    id: 89,
    topic: "plastic",
    topicLabel: "Chất dẻo & Vật liệu",
    q: "Hạt vi nhựa (microplastics) gây nguy hại cho hệ sinh thái biển chủ yếu vì nguyên nhân nào?",
    options: ["Sinh vật biển dễ ăn nhầm, tích tụ trong chuỗi thức ăn và hấp phụ các chất độc hữu cơ", "Làm nước biển đóng băng nhanh hơn", "Tăng lượng oxygen hòa tan trong nước", "Cung cấp dinh dưỡng cho san hô"],
    answer: 0,
    explain: "Vi nhựa (<5 mm) xâm nhập vào sinh vật biển, đi ngược lên chuỗi thức ăn và mang theo các chất ô nhiễm bám trên bề mặt."
  },
  {
    id: 90,
    topic: "plastic",
    topicLabel: "Chất dẻo & Vật liệu",
    q: "Sản phẩm 'hộp bã mía' thay thế hộp xốp PS có thành phần polymer chính là gì?",
    options: ["Cellulose (polymer thiên nhiên dễ phân hủy sinh học)", "Polystyrene", "Poly(vinyl chloride)", "Teflon"],
    answer: 0,
    explain: "Sợi bã mía giàu cellulose tự nhiên, chịu nhiệt tốt và phân hủy sinh học nhanh trong môi trường."
  },
  {
    id: 91,
    topic: "plastic",
    topicLabel: "Chất dẻo & Vật liệu",
    q: "Khi chọn hộp nhựa tái sử dụng nhiều lần để đựng cơm và đồ ăn mang đi học, nên ưu tiên các loại nhựa mang ký hiệu số mấy?",
    options: ["Số 5 (PP) hoặc số 2 (HDPE)", "Số 1 (PET) và số 6 (PS)", "Số 3 (PVC) và số 6 (PS)", "Nhựa không in ký hiệu"],
    answer: 0,
    explain: "Nhựa số 5 (PP) và số 2 (HDPE) an toàn cao, bền cơ học và được phép tái sử dụng nhiều lần."
  },
  {
    id: 92,
    topic: "plastic",
    topicLabel: "Chất dẻo & Vật liệu",
    q: "Quy trình '3 sạch' trước khi bỏ vỏ chai nhựa vào thùng rác tái chế là gì?",
    options: ["Đổ rỗng chất lỏng → Tráng sơ bằng nước → Ép dẹp chai", "Đập vỡ vụn → Ngâm xà phòng → Phơi 3 ngày", "Giữ nguyên nước thừa → Vặn chặt nắp → Bỏ thùng hữu cơ", "Bọc thêm 2 lớp túi nylon rồi vứt"],
    answer: 0,
    explain: "Đổ rỗng, tráng sơ tránh nấm mốc và ép dẹp giúp giảm thể tích vận chuyển đến nhà máy tái chế."
  },
  {
    id: 93,
    topic: "plastic",
    topicLabel: "Chất dẻo & Vật liệu",
    q: "Nhựa PP bị lão hóa dưới tác dụng của tia UV và hóa chất khi độ polymer hóa trung bình giảm xuống dưới 5 000. Dấu hiệu thực tế dễ thấy của hộp nhựa PP đã lão hóa là gì?",
    options: ["Bề mặt trầy xước sâu, ngả màu đục, giòn hơn và bám mùi thức ăn lâu ngày", "Hộp trở nên trong suốt hơn và nặng gấp đôi", "Hộp tự phát sáng trong bóng tối", "Hộp tan hoàn toàn trong nước lạnh"],
    answer: 0,
    explain: "Khi polymer bị cắt mạch lão hóa, hộp nhựa ngả đục, dễ giòn nứt, trầy xước và bám mùi — cần thay mới."
  },
  {
    id: 94,
    topic: "plastic",
    topicLabel: "Chất dẻo & Vật liệu",
    q: "Trong sản xuất công nghiệp PVC từ ethylene (CH<sub>2</sub>=CH<sub>2</sub>) theo sơ đồ: Ethylene + Cl<sub>2</sub> → 1,2-dichloroethane → Vinyl chloride → PVC, phản ứng chuyển 1,2-dichloroethane (500°C) thành vinyl chloride thuộc loại phản ứng nào?",
    options: ["Phản ứng tách (tách HCl)", "Phản ứng cộng", "Phản ứng trùng ngưng", "Phản ứng este hóa"],
    answer: 0,
    explain: "ClCH2-CH2Cl bị nhiệt phân ở 500°C tách phân tử HCl tạo CH2=CH-Cl (phản ứng tách)."
  },
  {
    id: 95,
    topic: "plastic",
    topicLabel: "Chất dẻo & Vật liệu",
    q: "Công thức hóa học của monomer dùng để điều chế nhựa Teflon (PTFE) là gì?",
    options: ["CF<sub>2</sub>=CF<sub>2</sub> (tetrafluoroethylene)", "CH<sub>2</sub>=CHCl", "CH<sub>2</sub>=CF<sub>2</sub>", "CCl<sub>2</sub>=CCl<sub>2</sub>"],
    answer: 0,
    explain: "Trùng hợp tetrafluoroethylene (CF2=CF2) thu được poly(tetrafluoroethylene) (Teflon)."
  },
  {
    id: 96,
    topic: "plastic",
    topicLabel: "Chất dẻo & Vật liệu",
    q: "Nhựa novolac (một dạng của PPF mạch không nhánh) được điều chế bằng cách đun nóng hỗn hợp phenol và formaldehyde (dư phenol) với xúc tác nào?",
    options: ["Xúc tác acid", "Xúc tác Na kim loại", "Xúc tác bột sắt", "Không cần đun nóng"],
    answer: 0,
    explain: "Đun nóng phenol dư với formaldehyde có xúc tác acid tạo nhựa novolac mạch không nhánh."
  },
  {
    id: 97,
    topic: "plastic",
    topicLabel: "Chất dẻo & Vật liệu",
    q: "Khối lượng phân tử của một mắt xích thủy tinh hữu cơ PMMA (-CH<sub>2</sub>-C(CH<sub>3</sub>)(COOCH<sub>3</sub>)-) là bao nhiêu g/mol?",
    options: ["100", "86", "104", "62,5"],
    answer: 0,
    explain: "Monomer methyl methacrylate C5H8O2 có M = 5×12 + 8 + 32 = 100 g/mol."
  },
  {
    id: 98,
    topic: "plastic",
    topicLabel: "Chất dẻo & Vật liệu",
    q: "Thành phần nào trong vật liệu composite đóng vai trò liên kết các thành phần cốt lại với nhau và truyền ứng suất?",
    options: ["Vật liệu nền (thường là polymer)", "Chất tạo màu", "Nước cất", "Khí trơ"],
    answer: 0,
    explain: "Vật liệu nền (polymer nhiệt dẻo hoặc nhiệt rắn) bao bọc, bảo vệ và liên kết vật liệu cốt thành khối thống nhất."
  },
  {
    id: 99,
    topic: "plastic",
    topicLabel: "Chất dẻo & Vật liệu",
    q: "Hộp xốp (số 6) đã dính nhiều dầu mỡ sau bữa ăn trưa nên bỏ vào ngăn thùng rác nào trong hệ thống phân loại 3 ngăn?",
    options: ["Ngăn rác thải còn lại", "Ngăn rác hữu cơ ủ phân", "Ngăn nhựa tái chế sạch", "Ngăn thu gom pin"],
    answer: 0,
    explain: "Nhựa xốp bẩn dính dầu mỡ rất khó làm sạch và hầu như không tái chế được nên bỏ vào ngăn rác thải còn lại."
  },
  {
    id: 100,
    topic: "fiber",
    topicLabel: "Tơ & Cao su",
    q: "Đặc điểm cấu tạo chung của các polymer dùng làm tơ là gì?",
    options: ["Mạch không phân nhánh, xếp song song với nhau, tương đối bền với dung môi thông thường", "Có cấu trúc mạng không gian cứng giòn", "Mạch phân nhánh rất dày đặc", "Phân tử khối rất nhỏ và dễ bay hơi"],
    answer: 0,
    explain: "Polymer làm tơ phải có mạch thẳng (không phân nhánh), xếp song song để dễ kéo thành sợi mảnh, dai và bền."
  },
  {
    id: 101,
    topic: "fiber",
    topicLabel: "Tơ & Cao su",
    q: "Dãy nào sau đây chỉ gồm các loại tơ THIÊN NHIÊN?",
    options: ["Bông, đay, tơ tằm, len lông cừu", "Tơ tằm, tơ visco, bông", "Nylon-6,6, len, tơ capron", "Tơ cellulose acetate, tơ tằm, bông"],
    answer: 0,
    explain: "Bông và đay có nguồn gốc thực vật (cellulose); tơ tằm và len có nguồn gốc động vật (protein)."
  },
  {
    id: 102,
    topic: "fiber",
    topicLabel: "Tơ & Cao su",
    q: "Dãy nào sau đây chỉ gồm các loại tơ TỔNG HỢP?",
    options: ["Tơ capron, nylon-6,6, tơ nitron, tơ lapsan", "Tơ visco, tơ capron, tơ nitron", "Tơ tằm, nylon-6,6, tơ cellulose acetate", "Bông, tơ lapsan, nylon-6,6"],
    answer: 0,
    explain: "Tơ capron, nylon-6,6, tơ nitron và tơ lapsan đều được tổng hợp hoàn toàn từ các monomer hóa học."
  },
  {
    id: 103,
    topic: "fiber",
    topicLabel: "Tơ & Cao su",
    q: "Tơ lapsan (tơ polyester / PET) có độ bền cơ học, bền nhiệt và bền hóa chất cao được điều chế bằng phản ứng trùng ngưng giữa hai chất nào?",
    options: ["Terephthalic acid và ethylene glycol", "Adipic acid và hexamethylenediamine", "Phenol và formaldehyde", "Acrylic acid và ethanol"],
    answer: 0,
    explain: "Trùng ngưng terephthalic acid (p-HOOC-C6H4-COOH) với ethylene glycol (HO-CH2-CH2-OH) tạo poly(ethylene terephthalate) dùng kéo sợi tơ lapsan."
  },
  {
    id: 104,
    topic: "fiber",
    topicLabel: "Tơ & Cao su",
    q: "Vì sao quần áo làm từ tơ polyamide (nylon-6, nylon-6,6) và tơ tằm KÉM BỀN khi giặt bằng xà phòng có độ kiềm cao hoặc tiếp xúc với acid mạnh?",
    options: ["Vì trong mạch có chứa các nhóm amide/peptide (-CO-NH-) dễ bị thủy phân", "Vì chúng tan ngay trong nước lạnh", "Vì chúng chứa liên kết đôi C=C bị oxi hóa", "Vì chúng bị lưu hóa bởi kiềm"],
    answer: 0,
    explain: "Liên kết -CO-NH- trong tơ polyamide và tơ tằm dễ bị thủy phân trong môi trường acid mạnh hoặc kiềm mạnh."
  },
  {
    id: 105,
    topic: "fiber",
    topicLabel: "Tơ & Cao su",
    q: "Cách đơn giản để phân biệt nhanh vải dệt từ tơ tằm (protein) với vải dệt từ sợi bông (cellulose) là gì?",
    options: ["Đốt một mẩu sợi: tơ tằm có mùi khét như tóc cháy, sợi bông cháy không có mùi khét", "Ngâm vào nước lạnh: sợi bông tan hoàn toàn", "Sờ tay: tơ tằm cứng như kim loại", "Nhúng vào xăng: tơ tằm tan ngay"],
    answer: 0,
    explain: "Tơ tằm và len có bản chất protein (chứa N, S) nên khi đốt có mùi khét đặc trưng như tóc cháy."
  },
  {
    id: 106,
    topic: "fiber",
    topicLabel: "Tơ & Cao su",
    q: "Loại tơ nào sau đây thuộc nhóm tơ tổng hợp được điều chế bằng phản ứng TRÙNG HỢP từ monomer có nối đôi C=C?",
    options: ["Tơ nitron (olon)", "Nylon-6,6", "Tơ lapsan", "Tơ visco"],
    answer: 0,
    explain: "Tơ nitron được điều chế bằng phản ứng trùng hợp acrylonitrile (CH2=CH-CN)."
  },
  {
    id: 107,
    topic: "fiber",
    topicLabel: "Tơ & Cao su",
    q: "Con số '6,6' trong tên gọi của tơ nylon-6,6 có ý nghĩa gì?",
    options: ["Mỗi monomer (hexamethylenediamine và adipic acid) đều có 6 nguyên tử carbon", "Polymer chỉ gồm 66 mắt xích", "Nhiệt độ nóng chảy là 66°C", "Độ bền gấp 6,6 lần sợi bông"],
    answer: 0,
    explain: "Hexamethylenediamine (H2N-(CH2)6-NH2) có 6 C và adipic acid (HOOC-(CH2)4-COOH) cũng có 6 C."
  },
  {
    id: 108,
    topic: "fiber",
    topicLabel: "Tơ & Cao su",
    q: "Tơ enang (nylon-7) được điều chế bằng phản ứng trùng ngưng monomer nào sau đây?",
    options: ["ω-aminoenantoic acid (H<sub>2</sub>N-(CH<sub>2</sub>)<sub>6</sub>-COOH)", "ε-aminocaproic acid", "Adipic acid", "Acrylonitrile"],
    answer: 0,
    explain: "Trùng ngưng ω-aminoenantoic acid (7 nguyên tử C) thu được tơ nylon-7 (enang)."
  },
  {
    id: 109,
    topic: "fiber",
    topicLabel: "Tơ & Cao su",
    q: "Trong mắt xích của tơ capron (-NH-(CH<sub>2</sub>)<sub>5</sub>-CO-), có bao nhiêu nguyên tử carbon?",
    options: ["6", "5", "7", "12"],
    answer: 0,
    explain: "Mắt xích -NH-(CH2)5-CO- gồm 5 C trong nhóm CH2 và 1 C trong nhóm CO, tổng cộng 6 C (nên gọi là nylon-6)."
  },
  {
    id: 110,
    topic: "fiber",
    topicLabel: "Tơ & Cao su",
    q: "Khối lượng phân tử của một mắt xích tơ capron (-NH-(CH<sub>2</sub>)<sub>5</sub>-CO-) là bao nhiêu g/mol?",
    options: ["113", "226", "53", "162"],
    answer: 0,
    explain: "Mắt xích C6H11NO có M = 72 + 11 + 14 + 16 = 113 g/mol."
  },
  {
    id: 111,
    topic: "fiber",
    topicLabel: "Tơ & Cao su",
    q: "Khối lượng phân tử của một mắt xích tơ nitron (-CH<sub>2</sub>-CH(CN)-) là bao nhiêu g/mol?",
    options: ["53", "62,5", "42", "104"],
    answer: 0,
    explain: "Mắt xích C3H3N có M = 36 + 3 + 14 = 53 g/mol."
  },
  {
    id: 112,
    topic: "fiber",
    topicLabel: "Tơ & Cao su",
    q: "Tơ cellulose acetate được sản xuất bằng cách cho cellulose phản ứng với chất nào?",
    options: ["Anhydride acetic ((CH<sub>3</sub>CO)<sub>2</sub>O)", "Dung dịch NaOH loãng", "Khí chlorine", "Formaldehyde"],
    answer: 0,
    explain: "Este hóa cellulose bằng anhydride acetic tạo cellulose diacetate/triacetate dùng kéo sợi tơ cellulose acetate."
  },
  {
    id: 113,
    topic: "fiber",
    topicLabel: "Tơ & Cao su",
    q: "Tơ nào sau đây thuộc loại tơ polyester (chứa nhóm chức ester -COO- trong mạch chính)?",
    options: ["Tơ lapsan (PET)", "Tơ capron", "Nylon-6,6", "Tơ nitron"],
    answer: 0,
    explain: "Tơ lapsan (poly(ethylene terephthalate)) chứa các liên kết ester -COO- nên thuộc nhóm tơ polyester."
  },
  {
    id: 114,
    topic: "fiber",
    topicLabel: "Tơ & Cao su",
    q: "Loại tơ nào mềm mại, giữ nhiệt tốt giống len tự nhiên nên thường dùng dệt vải may áo ấm, khăn choàng?",
    options: ["Tơ nitron (olon)", "Tơ visco", "Sợi đay", "Tơ cellulose acetate"],
    answer: 0,
    explain: "Tơ nitron (olon) có tính dai, xốp, bền với nhiệt và giữ nhiệt rất tốt nên hay dùng dệt áo len ấm."
  },
  {
    id: 115,
    topic: "fiber",
    topicLabel: "Tơ & Cao su",
    q: "Tính chất đặc trưng nhất giúp phân biệt cao su với chất dẻo và tơ là gì?",
    options: ["Tính đàn hồi (bị biến dạng khi chịu lực và trở lại hình dạng ban đầu khi thôi tác dụng lực)", "Giữ nguyên biến dạng khi thôi tác dụng lực", "Cứng giòn dễ vỡ như thủy tinh", "Dẫn điện tốt"],
    answer: 0,
    explain: "Cao su là vật liệu polymer có tính đàn hồi đặc trưng."
  },
  {
    id: 116,
    topic: "fiber",
    topicLabel: "Tơ & Cao su",
    q: "Trong cao su thiên nhiên, các mắt xích isoprene liên kết với nhau chủ yếu theo kiểu cấu hình nào?",
    options: ["cis-1,4-polyisoprene", "trans-1,4-polyisoprene", "1,2-polyisoprene", "3,4-polyisoprene"],
    answer: 0,
    explain: "Cao su thiên nhiên có cấu hình cis-1,4 giúp mạch xoắn cuộn lại, tạo nên tính đàn hồi tuyệt vời."
  },
  {
    id: 117,
    topic: "fiber",
    topicLabel: "Tơ & Cao su",
    q: "Khối lượng phân tử của một mắt xích cao su thiên nhiên (-CH<sub>2</sub>-C(CH<sub>3</sub>)=CH-CH<sub>2</sub>-) là bao nhiêu g/mol?",
    options: ["68", "54", "88,5", "42"],
    answer: 0,
    explain: "Mắt xích isoprene C5H8 có M = 5×12 + 8 = 68 g/mol."
  },
  {
    id: 118,
    topic: "fiber",
    topicLabel: "Tơ & Cao su",
    q: "Khối lượng phân tử của một mắt xích cao su buna (-CH<sub>2</sub>-CH=CH-CH<sub>2</sub>-) là bao nhiêu g/mol?",
    options: ["54", "68", "42", "28"],
    answer: 0,
    explain: "Mắt xích buta-1,3-diene C4H6 có M = 4×12 + 6 = 54 g/mol."
  },
  {
    id: 119,
    topic: "fiber",
    topicLabel: "Tơ & Cao su",
    q: "Cao su chloroprene (neoprene) có tính bền dầu, chịu nhiệt và khó cháy, được trùng hợp từ monomer nào?",
    options: ["Chloroprene (CH<sub>2</sub>=C(Cl)-CH=CH<sub>2</sub>)", "Vinyl chloride (CH<sub>2</sub>=CHCl)", "Isoprene", "Buta-1,3-diene"],
    answer: 0,
    explain: "Trùng hợp 2-chlorobuta-1,3-diene (chloroprene) thu được cao su chloroprene bền dầu và chịu nhiệt."
  },
  {
    id: 120,
    topic: "fiber",
    topicLabel: "Tơ & Cao su",
    q: "Loại cao su tổng hợp nào có tính CHỐNG DẦU rất tốt, thường dùng làm gioăng, ống dẫn xăng dầu?",
    options: ["Cao su buna-N (và cao su chloroprene)", "Cao su buna thường", "Cao su thiên nhiên chưa lưu hóa", "Cao su buna-S"],
    answer: 0,
    explain: "Cao su buna-N (chứa nhóm phân cực -CN từ acrylonitrile) kháng dầu mỡ và dung môi không phân cực rất tốt."
  },
  {
    id: 121,
    topic: "fiber",
    topicLabel: "Tơ & Cao su",
    q: "Loại cao su tổng hợp nào có độ đàn hồi cao và chịu mài mòn tốt, được dùng rất phổ biến để sản xuất lốp ô tô?",
    options: ["Cao su buna-S", "Cao su sống chưa lưu hóa", "Nhựa PVC", "Tơ visco"],
    answer: 0,
    explain: "Cao su buna-S (đồng trùng hợp buta-1,3-diene và styrene) có độ đàn hồi và chịu mài mòn cao, là nguyên liệu chính làm lốp xe."
  },
  {
    id: 122,
    topic: "fiber",
    topicLabel: "Tơ & Cao su",
    q: "Khi lưu hóa cao su bằng lưu huỳnh (khoảng 1–3% S), tính chất của cao su thay đổi như thế nào so với cao su chưa lưu hóa?",
    options: ["Tăng tính đàn hồi, chịu nhiệt, lâu mòn và khó tan trong dung môi hữu cơ hơn", "Trở nên chảy dính ở nhiệt độ thường", "Tan nhanh hơn trong xăng", "Mất hoàn toàn độ bền cơ học"],
    answer: 0,
    explain: "Cầu nối -S-S- tạo mạng không gian giúp cao su lưu hóa đàn hồi hơn, bền nhiệt, chống mài mòn và không tan trong xăng."
  },
  {
    id: 123,
    topic: "fiber",
    topicLabel: "Tơ & Cao su",
    q: "Vì sao đồ dùng bằng cao su (như dây chun, lốp xe) để lâu ngoài nắng gió dễ bị giòn, nứt (lão hóa cao su)?",
    options: ["Vì trong mạch cao su có các liên kết đôi C=C dễ bị oxi hóa bởi O<sub>2</sub>, O<sub>3</sub> và tia UV", "Vì cao su bị hòa tan trong nước mưa", "Vì cao su hút khí nitrogen", "Vì cao su chuyển thành tinh bột"],
    answer: 0,
    explain: "Các nối đôi C=C trong mạch cao su dễ phản ứng với oxygen, ozone dưới tác dụng của ánh sáng mặt trời gây đứt/lão hóa mạch."
  },
  {
    id: 124,
    topic: "fiber",
    topicLabel: "Tơ & Cao su",
    q: "Cao su thiên nhiên có thể tham gia phản ứng cộng với các chất nào sau đây do có liên kết đôi C=C trong mạch?",
    options: ["H<sub>2</sub>, Cl<sub>2</sub>, HCl", "NaOH, KOH", "NaCl, KNO<sub>3</sub>", "H<sub>2</sub>O ở nhiệt độ thường"],
    answer: 0,
    explain: "Nhờ chứa liên kết đôi C=C, cao su thiên nhiên tham gia được phản ứng cộng H2, halogen (Cl2, Br2) và HCl."
  },
  {
    id: 125,
    topic: "fiber",
    topicLabel: "Tơ & Cao su",
    q: "Cao su isopren tổng hợp được điều chế bằng phản ứng trùng hợp monomer nào?",
    options: ["Isoprene (2-methylbuta-1,3-diene)", "Buta-1,3-diene", "Propylene", "Styrene"],
    answer: 0,
    explain: "Trùng hợp isoprene với xúc tác thích hợp tạo cao su isopren có cấu trúc tương tự cao su thiên nhiên."
  },
  {
    id: 126,
    topic: "fiber",
    topicLabel: "Tơ & Cao su",
    q: "Trong sản xuất cao su buna, ký hiệu 'bu' và 'na' bắt nguồn từ đâu?",
    options: ["Monomer buta-1,3-diene và chất xúc tác kim loại Na", "Butane và khí nitrogen", "Buna là tên một thành phố", "Butanol và muối NaCl"],
    answer: 0,
    explain: "Buna ghép từ 'Bu' (buta-1,3-diene) và 'Na' (xúc tác sodium – Na)."
  },
  {
    id: 127,
    topic: "fiber",
    topicLabel: "Tơ & Cao su",
    q: "Một loại cao su lưu hóa có chứa 2% lưu huỳnh về khối lượng. Giả thiết lưu huỳnh chỉ tạo cầu nối -S-S- thay thế nguyên tử H. Bản chất liên kết giữa các mạch cao su là cầu nối gì?",
    options: ["Cầu nối disulfide (-S-S-)", "Cầu nối hydrogen", "Liên kết ion", "Liên kết kim loại"],
    answer: 0,
    explain: "Trong lưu hóa cao su, các nguyên tử lưu huỳnh tạo cầu nối cộng hóa trị disulfide (-S-S-) giữa các mạch carbon."
  },
  {
    id: 128,
    topic: "fiber",
    topicLabel: "Tơ & Cao su",
    q: "Khi trùng hợp 5,4 tấn buta-1,3-diene với hiệu suất 80%, khối lượng cao su buna thu được là bao nhiêu tấn?",
    options: ["4,32 tấn", "5,40 tấn", "6,75 tấn", "3,80 tấn"],
    answer: 0,
    explain: "Phản ứng trùng hợp bảo toàn khối lượng (nM = m): m cao su = 5,4 × 80% = 4,32 tấn."
  },
  {
    id: 129,
    topic: "fiber",
    topicLabel: "Tơ & Cao su",
    q: "Khi trùng hợp 6,8 tấn isoprene với hiệu suất 75%, khối lượng cao su isopren thu được là bao nhiêu tấn?",
    options: ["5,10 tấn", "6,80 tấn", "4,50 tấn", "5,44 tấn"],
    answer: 0,
    explain: "m cao su isopren = 6,8 × 75% = 5,10 tấn."
  },
  {
    id: 130,
    topic: "fiber",
    topicLabel: "Tơ & Cao su",
    q: "Trong các loại tơ sau: tơ tằm, tơ visco, tơ capron, tơ nitron, có bao nhiêu loại tơ thuộc nhóm tơ tổng hợp?",
    options: ["2 (tơ capron và tơ nitron)", "1 (chỉ tơ nitron)", "3 (tơ visco, tơ capron, tơ nitron)", "4 (tất cả)"],
    answer: 0,
    explain: "Tơ tằm là thiên nhiên, tơ visco là bán tổng hợp; chỉ có tơ capron và tơ nitron là tơ tổng hợp."
  },
  {
    id: 131,
    topic: "fiber",
    topicLabel: "Tơ & Cao su",
    q: "Loại tơ nào sau đây KHÔNG thuộc nhóm tơ polyamide?",
    options: ["Tơ nitron (olon)", "Tơ capron (nylon-6)", "Nylon-6,6", "Tơ enang (nylon-7)"],
    answer: 0,
    explain: "Tơ nitron là polyacrylonitrile (-CH2-CH(CN)-)n, không chứa nhóm amide -CO-NH- nên không phải tơ polyamide."
  },
  {
    id: 132,
    topic: "fiber",
    topicLabel: "Tơ & Cao su",
    q: "Nguyên liệu chính dùng để sản xuất tơ visco (tơ bán tổng hợp) là gì?",
    options: ["Cellulose (từ gỗ, tre, nứa)", "Tinh bột gạo", "Dầu mỏ", "Protein động vật"],
    answer: 0,
    explain: "Tơ visco được chế hóa từ cellulose thiên nhiên (bằng NaOH và CS2 rồi kéo sợi trong dung dịch acid)."
  }
];

module.exports = { QUESTION_BANK };
