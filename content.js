// Hồ sơ, số liệu tổng và liên hệ sửa thẳng trong index.html. File này giữ các danh sách dài.

// Số liệu series đếm từ kênh TikTok ngày 14/12/2026.
// [ảnh bìa, tên series, số tập, lượt xem, tập cao nhất, lượt xem tập đó, id video đó]
const SERIES = [
  ["s1", "Vén màn chuyện phím đàn", 16, 3640000, "Sonate Ánh trăng", 807000, "7542117174874279186"],
  ["s2", "Tất tần tật về Guitar, Ukulele", 36, 2470000, "Guitar acoustic", 416000, "7448618763517316359"],
  ["s3", "Giải mã âm lạ", 10, 1320000, "Nhạc cụ được chơi bằng sóng biển", 1100000, "7644781077315210517"],
  ["s4", "Chuyện đời khi rời ghế trống", 10, 1310000, "Phần 4", 646000, "7575871270751964437"],
  ["s5", "Cầm micro kể chuyện Piano", 11, 767000, "Có bao nhiêu loại Piano?", 293000, "7505014448818621704"],
  ["s6", "Thấu âm vĩ cầm", 10, 437000, "Có bao nhiêu loại Violin?", 178000, "7520578819565030663"],
  ["s7", "Nhạc cổ đánh đổ GenZ", 15, 342000, "Đàn tỳ bà", 52000, "7594466274462403861"],
  ["s8", "Violin và những giai thoại", 13, 327000, "Phần 9", 141000, "7535050679035923730"],
];
const MORE_SERIES = [
  ["La cà trà đá, “vá” guitar điện", 10, 214000],
  ["Giải mã Piano", 13, 201000],
  ["Điền vào chỗ Trống", 10, 191000],
  ["Đảo phách đào fact", 10, 159000],
  ["Nhâm nhi nâu đá", 3, 122000],
  ["Các thương hiệu nhạc cụ", 24, 121000],
  ["Kể chiện guitar điện", 10, 112000],
  ["Âm xưa cook nhạc nay", 10, 55000],
  ["Lắp ráp phòng làm nhạc", 10, 35000],
  ["Giải mã Keyboard", 6, 32000],
  ["Đồ nghề người chơi nhạc", 6, 21000],
  ["Ủa? Đây là nhạc cụ á?", 5, 5000],
];

// Khung Photoshop minh hoạ, layer trên cùng đứng đầu.
// Mỗi layer: [loại, tên, trái, trên, rộng, cao], vị trí tính theo % thiết kế.
// Loại: T chữ, P ảnh, A lớp chỉnh màu, G nhóm, B nền khoá. Dấu > ở trước: nằm trong nhóm
const WORKSPACES = {
  e1: { title: "the-embodiment.psd", ratio: 798 / 1000, layers: [
    ["T", "SLOWBURN", 9.8, 8, 81, 6.4],
    ["T", "THE EMBODIMENT", 10, 15.2, 80.5, 4.5],
    ["G", "Line-up", 9.7, 21.6, 80.8, 47.4],
    [">T", "MINH KOLECO MAGNUS", 16.5, 21.8, 71.5, 3],
    [">A", "Gradient Map", 9.7, 26.4, 80.8, 42.6],
    [">P", "Magnus", 64.4, 26.4, 26, 42.6],
    [">P", "Koleco", 37, 26.4, 26, 42.6],
    [">P", "Minh", 9.7, 26.4, 26, 42.6],
    ["T", "08.02 19:30 - TILL LATE", 36, 70.3, 28.5, 6.2],
    ["T", "2026", 27, 81.5, 47.5, 8.7],
    ["P", "Lưới cầu", 0, 79.5, 20.5, 20.5],
    ["B", "Background", 0, 0, 100, 100],
  ] },
  d7: { title: "stollen-macchiato.psd", ratio: 651 / 872, layers: [
    ["G", "Tiêu đề", 17.2, 72, 66.4, 14.1],
    [">T", "Summer in every sip.", 35.5, 72, 29.2, 2.7],
    [">T", "stollen macchiato", 17.2, 74.6, 65.8, 6.5],
    [">T", "Smooth cold brew, silky cream", 23.6, 82.3, 53, 3.8],
    ["G", "Chân trang", 3.6, 92.4, 93, 3.9],
    [">T", "08 Tran Khat Chan", 50.8, 93.9, 45.8, 2.3],
    [">T", "Slowburn Coffee & Bar", 3.6, 92.4, 15, 3.9],
    ["T", "COFFEE & BAR", 76.9, 5.9, 19.7, 2.2],
    ["P", "Logo Slowburn", 3.6, 3.4, 18.4, 5.6],
    ["P", "Ly stollen", 24.6, 21.2, 53.8, 47.4],
    ["P", "Bóng đổ", 0, 41.4, 58, 28],
    ["B", "Background", 0, 0, 100, 100],
  ] },
  c1: { title: "dau-do-phia-a-dong.psd", ratio: 749 / 1000, layers: [
    ["G", "Tiêu đề", 13.3, 22.6, 35.7, 20.2],
    [">T", "đâu đó", 13.3, 23.8, 7.5, 5.2],
    [">T", "phía", 21.2, 22.6, 13.4, 8],
    [">T", "Á Đông", 21, 29.4, 28, 13.3],
    ["T", "An artwork from", 20.9, 42.1, 18.5, 2.9],
    ["G", "Thương hiệu", 13.2, 18.9, 18.5, 4],
    [">T", "LAMMAU CERAMIC", 18.8, 20.2, 12.9, 1.7],
    [">P", "Con dấu", 13.2, 18.9, 5.2, 4],
    ["A", "Curves", 0, 0, 100, 100],
    ["P", "Tượng mèo", 47.9, 36.4, 31, 49.4],
    ["P", "Bóng mèo", 7, 45.4, 43, 32.5],
    ["B", "Background", 0, 0, 100, 100],
  ] },
};

// Mỗi mảng con là một hàng ảnh: [file trong media, rộng, cao, mô tả]
const GALLERIES = {
  poster: [[
    ["work/buddy", 782, 1000, "Poster Buddy Party cắt dán kiểu zine"],
    ["work/koleco", 1500, 776, "Banner đêm nhạc DJ Koleco"],
    ["work/e2", 722, 900, "Poster Slowburn The Embodiment, DJ Savage Me"],
    ["work/e3", 672, 900, "Poster mừng ngày Quốc tế Phụ nữ"],
    ["work/e1", 798, 1000, "Poster Slowburn The Embodiment, Minh, Koleco, Magnus"],
  ]],
  "do-uong": [[
    ["work/d1", 580, 776, "Bài đăng stollen macchiato nền nhung đỏ"],
    ["work/d2", 581, 780, "Bài đăng coldbrew chanh vàng"],
    ["work/d3", 584, 780, "Bài đăng Soft light, warm latte, máy pha"],
    ["work/d4", 580, 776, "Bài đăng Soft light, warm latte, ly latte"],
    ["work/d5", 581, 769, "Bài đăng Soft light, warm latte, tay pha"],
    ["work/d6", 584, 784, "Bài đăng hạt cà phê Colombia La Milan"],
    ["work/d7", 651, 872, "Bài đăng stollen macchiato nền trắng"],
  ], [
    ["work/d8", 651, 872, "Bài đăng Mont Blanc"],
    ["work/d11", 651, 873, "Bài đăng coldbrew cam vàng"],
    ["work/d9", 651, 872, "Bài đăng oolong vải hoa hồng"],
    ["work/d10", 651, 873, "Bài đăng oolong hibiscus xoài"],
    ["work/d12", 651, 873, "Bài đăng latte"],
    ["work/d13", 651, 873, "Bài đăng stollen macchiato cận cảnh"],
    ["work/d14", 651, 873, "Bài đăng cà phê tào phớ"],
  ]],
  "bai-gom": [[
    ["work/c1", 749, 1000, "Bài đăng Đâu đó phía Á Đông, tượng mèo"],
    ["work/c2", 749, 1000, "Bài đăng Nơi mây rẽ lối rồng bay"],
    ["work/c3", 671, 900, "Bài đăng Nơi luỹ tre ngủ yên, tượng trâu"],
    ["poster-1", 1000, 1328, "Bài đăng 12 Con Giáp, cụm tượng chuột màu ngà"],
    ["poster-2", 1000, 1328, "Bài đăng tượng trâu mộc trong xưởng tối"],
  ], [
    ["work/c5", 676, 900, "Bài đăng Kiên nhẫn, hai tượng trâu"],
    ["work/c6", 676, 900, "Bài đăng Kiên nhẫn, tượng trâu đen"],
    ["work/c7", 673, 900, "Bài đăng Kiên nhẫn, tượng trâu đỏ"],
    ["poster-3", 1000, 1328, "Bài đăng 12 con giáp, Đinh Mùi 2027, tượng dê"],
  ]],
  "truyen-thong": [[
    ["work/p1", 760, 390, "Khi nào một thương hiệu cần làm truyền thông?"],
    ["work/p2", 760, 389, "Sự kiện không chỉ để show mà để grow"],
    ["work/p3", 999, 1000, "Bộ bốn ảnh văn hoá, du lịch, thể thao, sức khoẻ"],
  ], [
    ["work/p5", 629, 633, "Inside một chiến dịch truyền thông có gì bên trong"],
    ["work/p6", 632, 633, "Làm truyền thông chỉ sáng tạo thôi là chưa đủ"],
    ["work/p7", 760, 389, "Customer lifecycle, từ điểm chạm đến điểm gắn bó"],
    ["work/p11", 760, 770, "4 mảnh ghép, một tinh thần truyền thông"],
  ], [
    ["work/p8", 760, 391, "Làm branding nghệ thuật"],
    ["work/p9", 760, 423, "Truyền thông và lĩnh vực văn hoá"],
    ["work/p10", 760, 389, "Trải nghiệm thương hiệu"],
    ["work/p12", 717, 900, "Tái định vị thương hiệu"],
  ]],
  "le-hoi": [[
    ["work/palanquin", 665, 1000, "Đoàn người áo đỏ khiêng kiệu trong lễ hội"],
    ["work/mask", 1009, 1000, "Người đeo mặt nạ vàng giơ quạt giấy"],
    ["work/drummer", 658, 1000, "Người đàn ông khăn xếp đứng dưới cờ hội"],
    ["work/f1", 654, 986, "Hai người đàn ông khoác vai nhau trong đêm hội"],
  ], [
    ["work/f2", 910, 606, "Đoàn rước kiệu đỏ đi giữa hai hàng cờ"],
    ["work/elder", 640, 969, "Cụ ông áo mũ đỏ thêu vàng trong lễ rước"],
    ["work/f3", 664, 1000, "Các cụ áo tế xanh làm lễ trong sân đình"],
  ], [
    ["work/stage", 848, 552, "Hàng nghệ nhân quan họ dưới ánh đèn đêm"],
    ["work/f4", 614, 930, "Nhóm trai kiệu áo đỏ nghỉ chân trên bậc đá"],
    ["work/f5", 1000, 664, "Bàn cờ tướng trên nền vải đỏ"],
  ]],
  "doi-thuong": [[
    ["work/reader", 536, 812, "Ông cụ đọc sách trong cửa hàng tối"],
    ["work/lotus", 562, 849, "Sen hồng trước hàng áo dài"],
    ["work/l1", 590, 894, "Ông cụ áo lính xanh ngồi quán vỉa hè"],
    ["work/l2", 590, 890, "Ván cờ tướng trong ngõ, nhìn từ trên cao"],
  ], [
    ["work/l3", 574, 862, "Cẩm tú cầu hồng và xanh trước tiệm hoa"],
    ["work/l4", 806, 530, "Ấm chén gốm men nâu trên kệ"],
    ["work/l5", 514, 778, "Dòng xe dưới hàng cây lá vàng"],
    ["work/l6", 574, 870, "Cành đào nở hoa"],
  ]],
  hue: [[
    ["work/market", 1500, 987, "Những người bán hoa ngồi nghỉ ở chợ Đông Ba"],
    ["work/h1", 677, 1000, "Lầu ngói đỏ trên bậc đá giữa vườn cây"],
    ["work/h2", 1000, 660, "Tượng đá quan hầu, ngựa và voi trong sân lăng"],
  ], [
    ["work/hue", 1390, 917, "Nắng xiên qua hàng cây ở Huế"],
    ["work/h3", 662, 1000, "Cổng cổ dưới tán cây"],
    ["work/h4", 1000, 664, "Hai người mặc áo dài đi dạo bên hồ"],
  ]],
  "g-tranh": [[
    ["work/art-1", 744, 1000, "Tranh minh hoạ: vị phán quan ngồi bàn, hai vị đội mũ cao đứng sau"],
    ["work/art-2", 999, 1000, "Tranh minh hoạ: cô gái áo xanh ngọc cầm quạt giữa khung rồng vàng"],
    ["work/art-3", 788, 1000, "Tranh minh hoạ: thần hổ ngồi toà sen, bốn con hổ chầu quanh"],
    ["work/plate-1", 997, 1000, "Đĩa gốm vẽ tay chữ Vinh Hoa, em bé ôm gà theo lối tranh Đông Hồ"],
    ["work/plate-2", 1000, 1000, "Đĩa gốm vẽ tay chữ Phú Quý, em bé ôm vịt đội mũ lưỡi trai"],
  ]],
};

// Thời điểm cắt thật (giây) trong phim "Văn hoá", đo bằng ffmpeg.
const FILM_LENGTH = 351.8;
const CUTS = [0,1.5,3.1,4.6,6,7.6,9.1,10.6,12.1,13.6,15,17.3,21.1,25.8,26.6,29.5,31.5,32.4,33.2,33.8,37.2,39.3,40.7,42.2,45,48.7,50.6,95.3,97.4,104.1,106.9,108.4,109.9,113.3,115.3,117.9,120.1,122.2,126.1,127.7,130.3,133.1,138.9,140.6,144.1,154.9,168.1,169.9,171.5,173.3,174.9,176.2,177.9,178.6,180.5,182.7,184.7,187.1,189.6,195,196.1,209.4,213.4,217.4,222.8,230,236.8,243.5,247.5,250.7,255.5,257.2,260.1,264.7,267.9,278.6,280.3,282.1,283.6,284.9,287.4,298.2,304.4,315.2,316.2,316.9,317.8,319.1,323,324.8,326.7,329.2,331.4,335,337.8,340.8,342.8,346.2,347.9];
