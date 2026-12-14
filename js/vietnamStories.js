// Each page includes the narration and the word used in story practice.
function tale(id, titleVi, titleEn, cover, moral, pages) {
  return {
    id, titleVi, titleEn, moral, tag: 'Việt Nam',
    cover: '/assets/words/' + cover + '.jpg',
    pages: pages.map(([en, vi, focusEn, focusVi, emoji]) => ({ en, vi, focusEn, focusVi, emoji })),
  };
}

export const VIETNAM_STORIES = [
  tale('vu_sua', 'Sự tích cây vú sữa', 'The Star Apple Tree', 'milk', 'Hãy nói lời yêu thương với người chăm sóc con mỗi ngày.', [
    ['One day, a little boy got angry and ran away from home.', 'Một hôm, cậu bé giận dỗi bỏ nhà đi.', 'Home', 'Nhà', '🏡'],
    ['His mother waited by the gate. Day after day, she watched the road.', 'Mẹ đứng đợi bên cổng. Ngày qua ngày, mẹ ngóng về cuối đường.', 'Mother', 'Mẹ', '👩'],
    ['At last he came home. A tree stood where his mother used to wait.', 'Cuối cùng cậu trở về. Nơi mẹ thường đứng đợi giờ có một cái cây.', 'Tree', 'Cây', '🌳'],
    ['“Mom!” he cried. A round fruit dropped into his hands.', '“Mẹ ơi!” Cậu bật khóc. Một quả tròn rơi vào tay cậu.', 'Fruit', 'Quả', '🟣'],
    ['The juice was sweet like milk. The branches hugged him like his mother.', 'Nước quả ngọt như sữa. Cành cây ôm lấy cậu như vòng tay mẹ. Từ đó, người ta gọi cây ấy là cây vú sữa.', 'Milk', 'Sữa', '🥛'],
  ]),
  tale('thanh_giong', 'Thánh Gióng', 'The Hero of Giong Village', 'rice', 'Khi cùng góp sức, cả làng làm được việc lớn.', [
    ['At three, Giong had never spoken. Then a royal messenger came to his village.', 'Lên ba, Gióng vẫn chưa biết nói. Một hôm, sứ giả nhà vua đến làng.', 'Village', 'Làng', '🏘️'],
    ['“I will protect our home! Please bring me an iron horse,” said Giong.', '“Con sẽ bảo vệ quê hương! Xin mang cho con một con ngựa sắt,” Gióng cất tiếng.', 'Horse', 'Ngựa', '🐎'],
    ['The villagers brought rice. With every bowl, Giong grew taller!', 'Bà con mang cơm đến. Ăn hết mỗi bát, Gióng lại cao thêm!', 'Bowl', 'Bát', '🥣'],
    ['Now a giant, Giong rode out and drove the invaders away.', 'Gióng đã thành tráng sĩ khổng lồ. Chàng cưỡi ngựa đánh đuổi giặc ngoại xâm.', 'Giant', 'Người khổng lồ', '🦸'],
    ['At the top of the mountain, the horse carried him into the sky.', 'Trên đỉnh núi, ngựa sắt đưa Gióng bay lên trời. Dân làng nhớ ơn, gọi chàng là Thánh Gióng.', 'Sky', 'Bầu trời', '☁️'],
  ]),
  tale('son_tinh', 'Sơn Tinh – Thủy Tinh', 'The Mountain and Water Lords', 'rain', 'Bình tĩnh và đoàn kết giúp mọi người vượt qua khó khăn.', [
    ['Two lords wished to marry Princess Mi Nuong. One ruled mountains, the other ruled water.', 'Hai vị thần cùng muốn cưới công chúa Mị Nương. Sơn Tinh cai quản núi, Thủy Tinh cai quản nước.', 'Princess', 'Công chúa', '👸'],
    ['“Who can bring the wedding gifts first?” asked the king.', 'Vua Hùng hỏi: “Ai sẽ mang sính lễ đến trước?”', 'King', 'Vua', '👑'],
    ['At sunrise, the Mountain Lord arrived first. The princess went with him.', 'Khi mặt trời mọc, Sơn Tinh mang lễ đến trước. Công chúa theo chàng về núi.', 'Sunrise', 'Bình minh', '🌅'],
    ['The Water Lord was angry. He sent heavy rain. The rivers rose.', 'Thủy Tinh đến sau, tức giận làm mưa lớn. Nước sông dâng cao.', 'Rain', 'Mưa', '🌧️'],
    ['The Mountain Lord lifted the hills higher and higher. At last, the water fell.', 'Sơn Tinh nâng đồi núi cao mãi. Cuối cùng, Thủy Tinh đành rút nước.', 'Mountain', 'Núi', '⛰️'],
  ]),
  tale('banh_chung', 'Sự tích bánh chưng, bánh giầy', 'The Square and Round Rice Cakes', 'rice', 'Hạt gạo nhỏ bé chứa bao công sức của người làm ruộng.', [
    ['The king asked his sons to bring a special dish for Tet.', 'Vua Hùng muốn các con dâng một món ăn đặc biệt ngày Tết.', 'Dish', 'Món ăn', '🍽️'],
    ['In a dream, Lang Lieu heard a voice. “Use the rice you grow.”', 'Trong mơ, Lang Liêu nghe lời mách bảo: “Hãy dùng gạo con trồng được.”', 'Rice', 'Gạo', '🌾'],
    ['He wrapped rice, beans and pork in green leaves. His square cake stood for the earth.', 'Chàng gói gạo nếp, đậu và thịt trong lá dong xanh. Bánh chưng vuông tượng trưng cho đất.', 'Square', 'Hình vuông', '🟩'],
    ['He pounded sticky rice into round white cakes for the sky.', 'Chàng giã xôi nếp làm bánh giầy tròn trắng tượng trưng cho trời.', 'Round', 'Tròn', '⚪'],
    ['The king chose his cakes. Families still share them at Tet.', 'Nhà vua chọn hai món bánh của chàng. Đến nay, nhiều gia đình vẫn cùng thưởng thức bánh ngày Tết.', 'Family', 'Gia đình', '👪'],
  ]),
  tale('tram_dot', 'Cây tre trăm đốt', 'The Hundred-Section Bamboo', 'tree', 'Đã hứa thì hãy giữ lời.', [
    ['A farmer promised a young worker a wedding. Then he asked for bamboo with a hundred sections.', 'Phú ông hứa gả con gái cho anh Khoai. Đến ngày cưới, ông lại đòi một cây tre trăm đốt.', 'Bamboo', 'Tre', '🎋'],
    ['The young man searched the forest all day. No stem was long enough.', 'Anh Khoai tìm khắp rừng suốt ngày. Chẳng cây nào đủ dài.', 'Forest', 'Rừng', '🌲'],
    ['A kind old man appeared. “Count out a hundred pieces,” he said.', 'Bụt hiện ra, bảo anh: “Con hãy đếm cho đủ một trăm đốt tre.”', 'Count', 'Đếm', '🔢'],
    ['“Join together!” The pieces became one tall stem. “Come apart!” Now he could carry them home.', '“Khắc nhập!” Các đốt ghép thành cây tre cao vút. “Khắc xuất!” Tre rời ra cho anh mang về.', 'Together', 'Cùng nhau', '🤝'],
    ['At home he joined them again. The farmer stared and kept his promise.', 'Về nhà, anh ghép tre lại. Phú ông tròn mắt, đành giữ lời và tổ chức đám cưới.', 'Wedding', 'Đám cưới', '💒'],
  ]),
  tale('cay_khe', 'Ăn khế trả vàng', 'Star Fruit for Gold', 'bird', 'Biết đủ giúp con giữ được những điều quý giá.', [
    ['The younger brother had just one star fruit tree. A big bird came to eat the fruit.', 'Người em chỉ có một cây khế. Một con chim lớn bay tới ăn quả.', 'Bird', 'Chim', '🐦'],
    ['“I will pay you in gold. Bring a small bag!” sang the bird.', 'Chim hót: “Ăn một quả, trả cục vàng. May túi ba gang, mang đi mà đựng!”', 'Bag', 'Túi', '👜'],
    ['They flew to an island. The younger brother filled his little bag and flew home.', 'Chim đưa người em ra đảo. Anh bỏ vàng vừa đầy túi nhỏ rồi bay về.', 'Island', 'Đảo', '🏝️'],
    ['His older brother traded for the tree. He made a huge bag and packed it with gold.', 'Người anh đổi gia tài lấy cây khế. Anh may túi thật to rồi nhét đầy vàng.', 'Gold', 'Vàng', '🪙'],
    ['The bag was too heavy. The bird tipped over, and the brother fell into the sea.', 'Túi nặng quá! Chim nghiêng cánh, người anh cùng túi vàng rơi xuống biển.', 'Sea', 'Biển', '🌊'],
  ]),
  tale('chu_cuoi', 'Sự tích chú Cuội', 'The Man in the Moon', 'moon', 'Hãy lắng nghe và chăm sóc cây cối thật cẩn thận.', [
    ['Cuoi saw a tiger heal her cub with a leaf.', 'Cuội thấy hổ mẹ dùng một chiếc lá cứu hổ con.', 'Tiger', 'Hổ', '🐯'],
    ['He planted the magic tree at home and helped sick people.', 'Cuội đem cây thần về trồng và dùng lá chữa bệnh cho mọi người.', 'Leaf', 'Lá', '🍃'],
    ['The tree needed clean water. One day, someone poured dirty water on it by mistake.', 'Cây chỉ ưa nước sạch. Một hôm, có người vô ý tưới nước bẩn vào gốc.', 'Water', 'Nước', '💧'],
    ['Up went the tree! Cuoi grabbed its roots and flew up too.', 'Cây bật gốc bay lên! Cuội níu lấy rễ, thế là bay theo luôn.', 'Roots', 'Rễ cây', '🌱'],
    ['Look at the full moon. Can you see Cuoi sitting under his tree?', 'Bé nhìn trăng tròn xem. Có thấy chú Cuội ngồi dưới gốc đa không?', 'Moon', 'Mặt trăng', '🌕'],
  ]),
];
