// ============================================================
// Mình Study — Chương trình học Tiếng Trung Phổ Thông cho bé Việt
// 16 Chặng • 50 Bài học • 140 Từ vựng (Chữ Hán + Pinyin 4 thanh điệu)
// Tái sử dụng 100% ảnh Pixar 3D, Banner 16 Chặng & 12 Video Veo 3D!
// ============================================================

import { chineseReading } from './chineseReadings.js';
import { WORDS_JA, UNITS_JA, vocabularyPath } from './japanese.js';
import { WORDS as EN_WORDS, UNITS as EN_UNITS } from './curriculum.js';

const TONE1 = /[āēīōūǖĀĒĪŌŪǕ]/;
const TONE2 = /[áéíóúǘÁÉÍÓÚǗ]/;
const TONE3 = /[ǎěǐǒǔǚǍĚǏǑǓǙ]/;
const TONE4 = /[àèìòùǜÀÈÌÒÙǛ]/;

function escapeHtmlBasic(str) {
  return String(str ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

export function getSyllableTone(syl) {
  if (TONE1.test(syl)) return 1;
  if (TONE2.test(syl)) return 2;
  if (TONE3.test(syl)) return 3;
  if (TONE4.test(syl)) return 4;
  return 0;
}

/**
 * Renders Pinyin with color-coded Mandarin 4-tone spans (Tone 1 red, Tone 2 green, Tone 3 blue, Tone 4 purple).
 */
export function renderTonePinyinHtml(pinyin) {
  const clean = String(pinyin || '').trim();
  if (!clean) return '';
  return clean
    .split(/(\s+)/)
    .map((part) => {
      if (!part.trim()) return part;
      const tone = getSyllableTone(part);
      return `<span class="py-syl py-t${tone}">${escapeHtmlBasic(part)}</span>`;
    })
    .join('');
}

const ZH_WORD_MAP = {
  // --- CHẶNG 1: CHÀO HỎI & TỪ ĐẦU TIÊN ---
  hello: { zh: '你好', pinyin: 'nǐ hǎo', phonetic: 'ní hảo', exZh: '你好！', exVi: 'Xin chào nha!', tip: 'Vẫy tay chào bạn mới: Nǐ hǎo (Ní hảo)!' },
  bye: { zh: '再见', pinyin: 'zài jiàn', phonetic: 'chai chen', exZh: '再见！', exVi: 'Tạm biệt nhé!', tip: 'Zài jiàn nghĩa là “Hẹn gặp lại” đó bé!' },
  thank_you: { zh: '谢谢', pinyin: 'xiè xie', phonetic: 'xia xìa', exZh: '谢谢妈妈！', exVi: 'Con cảm ơn Mẹ!', tip: 'Bé ngoan luôn nói Xiè xie (Cảm ơn)!' },
  good_job: { zh: '真棒', pinyin: 'zhēn bàng', phonetic: 'chên bang', exZh: '你真棒！', exVi: 'Bé giỏi quá đi!', tip: 'Giơ ngón cái khen nhau: Zhēn bàng!' },
  apple: { zh: '苹果', pinyin: 'píng guǒ', phonetic: 'phính cuổ', exZh: '红苹果', exVi: 'Quả táo đỏ', tip: 'Píng guǒ — quả táo đỏ giòn ngọt!' },
  ball: { zh: '球', pinyin: 'qiú', phonetic: 'chiếu', exZh: '踢球', exVi: 'Đá quả bóng', tip: 'Qiú (thanh 2 đi lên) là quả bóng tròn!' },
  cat: { zh: '小猫', pinyin: 'xiǎo māo', phonetic: 'xẻo mao', exZh: '可爱的小猫', exVi: 'Chú mèo nhỏ dễ thương', tip: 'Māo nghe giống tiếng mèo kêu “meo” nè!' },
  dog: { zh: '小狗', pinyin: 'xiǎo gǒu', phonetic: 'xẻo cẩu', exZh: '开心的小狗', exVi: 'Chú cún vui vẻ', tip: 'Xiǎo là nhỏ, gǒu là cún con (Hán-Việt: cẩu)!' },
  egg: { zh: '鸡蛋', pinyin: 'jī dàn', phonetic: 'chi tan', exZh: '一个鸡蛋', exVi: 'Một quả trứng gà', tip: 'Jī là gà, dàn là trứng — trứng gà bổ dưỡng!' },
  fish: { zh: '小鱼', pinyin: 'xiǎo yú', phonetic: 'xẻo duy', exZh: '小鱼游泳', exVi: 'Chú cá nhỏ bơi lội', tip: 'Yú (Hán-Việt: ngư) là chú cá bơi dưới nước!' },
  duck: { zh: '小鸭', pinyin: 'xiǎo yā', phonetic: 'xẻo da', exZh: '黄色的小鸭', exVi: 'Chú vịt nhỏ màu vàng', tip: 'Yā kêu cạp cạp dễ thương quá!' },
  frog: { zh: '青蛙', pinyin: 'qīng wā', phonetic: 'ching oa', exZh: '绿色青蛙', exVi: 'Chú ếch màu xanh', tip: 'Qīng là xanh, wā là ếch — ếch kêu ộp ộp!' },

  // --- CHẶNG 2: MÀU SẮC & SỐ ĐẾM ---
  red: { zh: '红色', pinyin: 'hóng sè', phonetic: 'húng xơ', exZh: '红苹果', exVi: 'Quả táo đỏ', tip: 'Hóng (Hán-Việt: hồng) trong tiếng Trung là màu đỏ!' },
  blue: { zh: '蓝色', pinyin: 'lán sè', phonetic: 'lán xơ', exZh: '蓝天', exVi: 'Bầu trời xanh dương', tip: 'Lán sè là màu xanh da trời trong vắt!' },
  yellow: { zh: '黄色', pinyin: 'huáng sè', phonetic: 'hoáng xơ', exZh: '黄香蕉', exVi: 'Quả chuối vàng', tip: 'Huáng (Hán-Việt: hoàng) là màu vàng rực rỡ!' },
  green: { zh: '绿色', pinyin: 'lǜ sè', phonetic: 'luy xơ', exZh: '绿树', exVi: 'Cái cây xanh lá', tip: 'Lǜ (Hán-Việt: lục) là màu xanh lá cây!' },
  orange_color: { zh: '橙色', pinyin: 'chéng sè', phonetic: 'chứng xơ', exZh: '橙色气球', exVi: 'Bong bóng màu cam', tip: 'Chéng sè là màu cam tươi sáng!' },
  pink: { zh: '粉色', pinyin: 'fěn sè', phonetic: 'phẩn xơ', exZh: '粉色花朵', exVi: 'Bông hoa màu hồng', tip: 'Fěn sè là màu hồng phấn xinh xắn!' },
  purple: { zh: '紫色', pinyin: 'zǐ sè', phonetic: 'chử xơ', exZh: '紫葡萄', exVi: 'Chùm nho màu tím', tip: 'Zǐ sè là màu tím ngọt ngào như trái nho!' },
  white: { zh: '白色', pinyin: 'bái sè', phonetic: 'pái xơ', exZh: '白云', exVi: 'Đám mây trắng', tip: 'Bái (Hán-Việt: bạch) là màu trắng tinh!' },
  one: { zh: '一', pinyin: 'yī', phonetic: 'i', exZh: '一个苹果', exVi: 'Một quả táo', tip: 'Chữ 一 chỉ có 1 nét ngang — siêu dễ nhớ!' },
  two: { zh: '二', pinyin: 'èr', phonetic: 'ơ', exZh: '两只小猫', exVi: 'Hai chú mèo nhỏ', tip: 'Chữ 二 có 2 nét ngang song song!' },
  three: { zh: '三', pinyin: 'sān', phonetic: 'xan', exZh: '三颗星星', exVi: 'Ba ngôi sao', tip: 'Chữ 三 có đúng 3 nét ngang luôn nè!' },
  four: { zh: '四', pinyin: 'sì', phonetic: 'xư', exZh: '四只小鸭', exVi: 'Bốn chú vịt con', tip: 'Sì đọc dứt khoát thanh 4 đi xuống!' },
  five: { zh: '五', pinyin: 'wǔ', phonetic: 'ủ', exZh: '五根手指', exVi: 'Năm ngón tay xinh', tip: 'Wǔ (Hán-Việt: ngũ) — xòe 5 ngón tay đếm nào!' },

  // --- CHẶNG 3: ĐỘNG VẬT ĐÁNG YÊU ---
  bird: { zh: '小鸟', pinyin: 'xiǎo niǎo', phonetic: 'xẻo nẻo', exZh: '小鸟飞', exVi: 'Chú chim nhỏ bay cao', tip: 'Xiǎo niǎo hót líu lo trên cành cây!' },
  pig: { zh: '小猪', pinyin: 'xiǎo zhū', phonetic: 'xẻo chu', exZh: '粉色小猪', exVi: 'Chú heo hồng mũm mĩm', tip: 'Zhū là chú heo hồng dễ thương!' },
  cow: { zh: '奶牛', pinyin: 'nǎi niú', phonetic: 'nải nếu', exZh: '黑白奶牛', exVi: 'Bạn bò sữa trắng đen', tip: 'Nǎi là sữa, niú là bò — bò cho sữa ngon!' },
  chicken: { zh: '小鸡', pinyin: 'xiǎo jī', phonetic: 'xẻo chi', exZh: '黄色小鸡', exVi: 'Chú gà con màu vàng', tip: 'Xiǎo jī kêu chiếp chiếp dễ thương!' },
  lion: { zh: '狮子', pinyin: 'shī zi', phonetic: 'sư chư', exZh: '大狮子', exVi: 'Chú sư tử oai phong', tip: 'Shī zi nghe giống “Sư tử” tiếng Việt luôn nè!' },
  elephant: { zh: '大象', pinyin: 'dà xiàng', phonetic: 'ta xeng', exZh: '大象鼻子长', exVi: 'Chú voi có cái vòi dài', tip: 'Dà là to lớn, xiàng là con voi!' },
  monkey: { zh: '猴子', pinyin: 'hóu zi', phonetic: 'hấu chư', exZh: '小猴子爱吃香蕉', exVi: 'Chú khỉ thích ăn chuối', tip: 'Hóu zi (Hán-Việt: hầu) — chú khỉ tinh nghịch!' },
  rabbit: { zh: '兔子', pinyin: 'tù zi', phonetic: 'thu chư', exZh: '小白兔', exVi: 'Chú thỏ trắng tai dài', tip: 'Tù zi nhảy tưng tưng thật dễ thương!' },

  // --- CHẶNG 4: GIA ĐÌNH CỦA BÉ ---
  mom: { zh: '妈妈', pinyin: 'mā ma', phonetic: 'ma ma', exZh: '我爱妈妈', exVi: 'Con yêu Mẹ!', tip: 'Mā ma nghe giống hệt “Má” miền Nam luôn!' },
  dad: { zh: '爸爸', pinyin: 'bà ba', phonetic: 'pa pa', exZh: '我爱爸爸', exVi: 'Con yêu Ba!', tip: 'Bà ba nghe giống “Ba” siêu thân quen!' },
  baby: { zh: '宝宝', pinyin: 'bǎo bao', phonetic: 'pảo pao', exZh: '可爱宝宝', exVi: 'Em bé đáng yêu', tip: 'Bǎo bao nghĩa là “bảo bối nhỏ” của Ba Mẹ!' },
  family: { zh: '家人', pinyin: 'jiā rén', phonetic: 'che rấn', exZh: '我爱我的家人', exVi: 'Con yêu gia đình mình', tip: 'Jiā (gia) là nhà, rén (nhân) là người!' },
  grandma: { zh: '奶奶', pinyin: 'nǎi nai', phonetic: 'nải nai', exZh: '奶奶好！', exVi: 'Con chào Bà ạ!', tip: 'Nǎi nai là Bà Nội, Wài pó là Bà Ngoại nha!' },
  grandpa: { zh: '爷爷', pinyin: 'yé ye', phonetic: 'dế de', exZh: '爷爷好！', exVi: 'Con chào Ông ạ!', tip: 'Yé ye là Ông Nội, Wài gōng là Ông Ngoại nha!' },
  brother: { zh: '哥哥', pinyin: 'gē ge', phonetic: 'cơ cơ', exZh: '我的哥哥', exVi: 'Anh trai của con', tip: 'Gē ge là anh trai, dì di là em trai!' },
  sister: { zh: '姐姐', pinyin: 'jiě jie', phonetic: 'chẻ che', exZh: '我的姐姐', exVi: 'Chị gái của con', tip: 'Jiě jie là chị gái, mèi mei là em gái!' },

  // --- CHẶNG 5: TRÁI CÂY & MÓN ĂN ---
  banana: { zh: '香蕉', pinyin: 'xiāng jiāo', phonetic: 'xeng cheo', exZh: '黄香蕉', exVi: 'Quả chuối vàng thơm', tip: 'Xiāng là thơm, jiāo là chuối!' },
  orange_fruit: { zh: '橙子', pinyin: 'chéng zi', phonetic: 'chứng chư', exZh: '甜橙子', exVi: 'Quả cam ngọt', tip: 'Chéng zi là trái cam mọng nước!' },
  grape: { zh: '葡萄', pinyin: 'pú tao', phonetic: 'phú thao', exZh: '紫葡萄', exVi: 'Chùm nho tím ngọt', tip: 'Pú tao (Hán-Việt: bồ đào) là trái nho!' },
  watermelon: { zh: '西瓜', pinyin: 'xī guā', phonetic: 'xi qua', exZh: '甜西瓜', exVi: 'Dưa hấu ngọt mát', tip: 'Xī guā là quả dưa hấu mùa hè!' },
  milk: { zh: '牛奶', pinyin: 'niú nǎi', phonetic: 'nếu nải', exZh: '喝牛奶', exVi: 'Uống sữa tươi', tip: 'Niú (bò) + nǎi (sữa) = Sữa bò tươi!' },
  water: { zh: '水', pinyin: 'shuǐ', phonetic: 'suẩy', exZh: '喝水', exVi: 'Uống nước lọc', tip: 'Shuǐ (Hán-Việt: thủy) — uống đủ nước mỗi ngày nha!' },
  cake: { zh: '蛋糕', pinyin: 'dàn gāo', phonetic: 'tan cao', exZh: '生日蛋糕', exVi: 'Bánh kem sinh nhật', tip: 'Dàn (trứng) + gāo (bánh) = Bánh kem mềm mịn!' },
  bread: { zh: '面包', pinyin: 'miàn bāo', phonetic: 'men pao', exZh: '吃面包', exVi: 'Ăn bánh mì', tip: 'Miàn bāo là ổ bánh mì thơm lừng!' },

  // --- CHẶNG 6: THẾ GIỚI QUANH BÉ ---
  book: { zh: '书', pinyin: 'shū', phonetic: 'su', exZh: '看书', exVi: 'Đọc sách', tip: 'Shū (Hán-Việt: thư) là quyển sách hay!' },
  pencil: { zh: '铅笔', pinyin: 'qiān bǐ', phonetic: 'chen pỉ', exZh: '一支铅笔', exVi: 'Một cây bút chì', tip: 'Bǐ (Hán-Việt: bút) — cây bút chì bé tập viết!' },
  bag: { zh: '书包', pinyin: 'shū bāo', phonetic: 'su pao', exZh: '我的书包', exVi: 'Cặp sách của con', tip: 'Shū (sách) + bāo (túi) = Ba lô đựng sách!' },
  star: { zh: '星星', pinyin: 'xīng xing', phonetic: 'xing xing', exZh: '小星星', exVi: 'Ngôi sao nhỏ lấp lánh', tip: 'Xīng xing là ngôi sao trên bầu trời đêm!' },
  sun: { zh: '太阳', pinyin: 'tài yáng', phonetic: 'thai dáng', exZh: '大太阳', exVi: 'Ông mặt trời ấm áp', tip: 'Tài yáng (Hán-Việt: thái dương) là mặt trời!' },
  moon: { zh: '月亮', pinyin: 'yuè liang', phonetic: 'duê leng', exZh: '弯弯的月亮', exVi: 'Vầng trăng sáng', tip: 'Yuè (Hán-Việt: nguyệt) là mặt trăng dịu dàng!' },
  tree: { zh: '大树', pinyin: 'dà shù', phonetic: 'ta su', exZh: '绿色的大树', exVi: 'Cái cây xanh to', tip: 'Dà shù là cái cây xanh mát rợp bóng!' },
  flower: { zh: '花朵', pinyin: 'huā duǒ', phonetic: 'hoa tủa', exZh: '漂亮的花朵', exVi: 'Bông hoa thật đẹp', tip: 'Huā nghe gần giống “Hoa” tiếng Việt luôn!' },
  happy: { zh: '开心', pinyin: 'kāi xīn', phonetic: 'khai xin', exZh: '我很开心！', exVi: 'Con rất vui vẻ!', tip: 'Kāi xīn (khai tâm) nghĩa là lòng mở rộng vui vẻ!' },
  sad: { zh: '难过', pinyin: 'nán guò', phonetic: 'nán cua', exZh: '不要难过', exVi: 'Đừng buồn nha bé', tip: 'Nán guò là cảm thấy buồn một xíu!' },
  sleepy: { zh: '困了', pinyin: 'kùn le', phonetic: 'khun lơ', exZh: '宝宝困了', exVi: 'Em bé buồn ngủ rồi', tip: 'Kùn le là ngáp dài buồn ngủ rồi nè!' },

  // --- CHẶNG 7: CƠ THỂ CỦA BÉ ---
  eye: { zh: '眼睛', pinyin: 'yǎn jing', phonetic: 'dẻn ching', exZh: '大眼睛', exVi: 'Đôi mắt to tròn', tip: 'Yǎn jing là đôi mắt sáng long lanh!' },
  nose: { zh: '鼻子', pinyin: 'bí zi', phonetic: 'pí chư', exZh: '小鼻子', exVi: 'Cái mũi xinh', tip: 'Bí zi giúp bé ngửi mùi hoa thơm!' },
  mouth: { zh: '嘴巴', pinyin: 'zuǐ ba', phonetic: 'chuẩy pa', exZh: '笑眯眯的嘴巴', exVi: 'Cái miệng cười tươi', tip: 'Zuǐ ba dùng để hát và nói tiếng Trung!' },
  ear: { zh: '耳朵', pinyin: 'ěr duo', phonetic: 'ở tua', exZh: '两只耳朵', exVi: 'Đôi tai lắng nghe', tip: 'Ěr duo lắng nghe nhạc và giọng cô!' },
  hand: { zh: '小手', pinyin: 'xiǎo shǒu', phonetic: 'xẻo sẩu', exZh: '拍拍小手', exVi: 'Vỗ đôi bàn tay nhỏ', tip: 'Shǒu (Hán-Việt: thủ) là bàn tay!' },
  foot: { zh: '小脚', pinyin: 'xiǎo jiǎo', phonetic: 'xẻo trẻo', exZh: '跺跺小脚', exVi: 'Giậm đôi bàn chân nhỏ', tip: 'Xiǎo jiǎo giúp bé chạy nhảy thật nhanh!' },
  hair: { zh: '头发', pinyin: 'tóu fa', phonetic: 'thấu pha', exZh: '黑头发', exVi: 'Mái tóc đen mượt', tip: 'Tóu (đầu) + fa (tóc) = Mái tóc!' },
  tooth: { zh: '牙齿', pinyin: 'yá chǐ', phonetic: 'dá sử', exZh: '刷牙齿', exVi: 'Đánh răng sạch trắng', tip: 'Yá chǐ — bé nhớ đánh răng sáng tối nha!' },

  // --- CHẶNG 8: TRANG PHỤC XINH ---
  hat: { zh: '帽子', pinyin: 'mào zi', phonetic: 'mao chư', exZh: '红色帽子', exVi: 'Cái nón màu đỏ', tip: 'Mào zi — đội nón xinh khi đi nắng nha!' },
  shirt: { zh: '衬衫', pinyin: 'chèn shān', phonetic: 'chân san', exZh: '漂亮衬衫', exVi: 'Cái áo thật đẹp', tip: 'Chèn shān là chiếc áo mặc gọn gàng!' },
  dress: { zh: '裙子', pinyin: 'qún zi', phonetic: 'chuýn chư', exZh: '粉色裙子', exVi: 'Cái đầm màu hồng', tip: 'Qún zi là chiếc đầm công chúa xinh xắn!' },
  pants: { zh: '裤子', pinyin: 'kù zi', phonetic: 'khu chư', exZh: '蓝色裤子', exVi: 'Cái quần màu xanh', tip: 'Kù zi là chiếc quần năng động!' },
  shoe: { zh: '鞋子', pinyin: 'xié zi', phonetic: 'xía chư', exZh: '穿鞋子', exVi: 'Mang đôi giày vào', tip: 'Xié zi là đôi giày đi học của bé!' },
  sock: { zh: '袜子', pinyin: 'wà zi', phonetic: 'oa chư', exZh: '小白袜子', exVi: 'Đôi vớ trắng ấm áp', tip: 'Wà zi giữ ấm đôi chân nhỏ!' },
  glasses: { zh: '眼镜', pinyin: 'yǎn jìng', phonetic: 'dẻn ching', exZh: '酷酷的眼镜', exVi: 'Cặp mắt kính ngầu', tip: 'Yǎn (mắt) + jìng (kính) = Mắt kính!' },
  jacket: { zh: '外套', pinyin: 'wài tào', phonetic: 'oai thao', exZh: '暖暖的外套', exVi: 'Áo khoác ấm áp', tip: 'Wài tào mặc bên ngoài khi trời mát!' },

  // --- CHẶNG 9: NGÔI NHÀ CỦA BÉ ---
  bed: { zh: '小床', pinyin: 'xiǎo chuáng', phonetic: 'xẻo choáng', exZh: '暖暖的小床', exVi: 'Chiếc giường êm ái', tip: 'Xiǎo chuáng là chiếc giường ngủ thật êm!' },
  chair: { zh: '椅子', pinyin: 'yǐ zi', phonetic: 'ỉ chư', exZh: '坐椅子', exVi: 'Ngồi ngay ngắn trên ghế', tip: 'Yǐ zi là cái ghế gỗ nhỏ!' },
  table: { zh: '桌子', pinyin: 'zhuō zi', phonetic: 'chua chư', exZh: '大桌子', exVi: 'Cái bàn học gọn gàng', tip: 'Zhuō zi là chiếc bàn học của bé!' },
  door: { zh: '门', pinyin: 'mén', phonetic: 'mấn', exZh: '开门', exVi: 'Mở cánh cửa ra', tip: 'Mén (Hán-Việt: môn) — chữ 门 nhìn giống khung cửa!' },
  lamp: { zh: '台灯', pinyin: 'tái dēng', phonetic: 'thái tâng', exZh: '开台灯', exVi: 'Bật đèn bàn lên', tip: 'Dēng (Hán-Việt: đăng) là cái đèn sáng!' },
  clock: { zh: '闹钟', pinyin: 'nào zhōng', phonetic: 'nao chung', exZh: '小闹钟', exVi: 'Đồng hồ báo thức', tip: 'Zhōng (Hán-Việt: chung) là chiếc đồng hồ!' },
  cup: { zh: '杯子', pinyin: 'bēi zi', phonetic: 'pây chư', exZh: '喝水杯子', exVi: 'Cái ly uống nước', tip: 'Bēi zi là chiếc ly xinh của bé!' },
  spoon: { zh: '勺子', pinyin: 'sháo zi', phonetic: 'sáo chư', exZh: '小勺子', exVi: 'Cái muỗng nhỏ', tip: 'Sháo zi giúp bé tự xúc ăn giỏi lắm!' },

  // --- CHẶNG 10: XE CỘ & MÁY BAY ---
  car: { zh: '小汽车', pinyin: 'xiǎo qì chē', phonetic: 'xẻo chi chơ', exZh: '开小汽车', exVi: 'Lái xe hơi vù vù', tip: 'Chē (Hán-Việt: xa) là xe cộ!' },
  bus: { zh: '公交车', pinyin: 'gōng jiāo chē', phonetic: 'cung cheo chơ', exZh: '大公交车', exVi: 'Xe buýt to chở nhiều người', tip: 'Gōng jiāo chē là chiếc xe buýt vàng!' },
  bike: { zh: '自行车', pinyin: 'zì xíng chē', phonetic: 'chư xính chơ', exZh: '骑自行车', exVi: 'Đạp xe đạp vui quá', tip: 'Zì xíng chē là xe tự đạp bằng đôi chân!' },
  train: { zh: '火车', pinyin: 'huǒ chē', phonetic: 'hủa chơ', exZh: '长长的火车', exVi: 'Đoàn tàu hỏa dài', tip: 'Huǒ (hỏa) + chē (xa) = Tàu hỏa!' },
  plane: { zh: '飞机', pinyin: 'fēi jī', phonetic: 'phây chi', exZh: '飞机飞高高', exVi: 'Máy bay bay thật cao', tip: 'Fēi (phi) là bay — máy bay bay lên mây!' },
  boat: { zh: '小船', pinyin: 'xiǎo chuán', phonetic: 'xẻo choán', exZh: '划小船', exVi: 'Chèo chiếc thuyền nhỏ', tip: 'Chuán (Hán-Việt: thuyền) nghe siêu giống luôn!' },
  truck: { zh: '卡车', pinyin: 'kǎ chē', phonetic: 'khả chơ', exZh: '大卡车', exVi: 'Chiếc xe tải to khỏe', tip: 'Kǎ chē là chiếc xe tải chở hàng!' },
  rocket: { zh: '火箭', pinyin: 'huǒ jiàn', phonetic: 'hủa chen', exZh: '发射火箭', exVi: 'Phóng tên lửa vào vũ trụ', tip: 'Huǒ jiàn (Hán-Việt: hỏa tiễn) là tên lửa!' },

  // --- CHẶNG 11: THỜI TIẾT QUANH BÉ ---
  rain: { zh: '下雨', pinyin: 'xià yǔ', phonetic: 'xìa ủy', exZh: '下雨了', exVi: 'Trời đang đổ mưa', tip: 'Yǔ (Hán-Việt: vũ) — chữ 雨 nhìn giống hạt mưa rơi!' },
  cloud: { zh: '白云', pinyin: 'bái yún', phonetic: 'pái duýn', exZh: '一朵白云', exVi: 'Một đám mây trắng', tip: 'Yún (Hán-Việt: vân) là đám mây bồng bềnh!' },
  rainbow: { zh: '彩虹', pinyin: 'cǎi hóng', phonetic: 'sải húng', exZh: '美丽的彩虹', exVi: 'Cầu vồng 7 sắc đẹp quá', tip: 'Cǎi hóng là cầu vồng rực rỡ sau mưa!' },
  snow: { zh: '雪花', pinyin: 'xuě huā', phonetic: 'xuyể hoa', exZh: '白色雪花', exVi: 'Bông tuyết trắng rơi', tip: 'Xuě (tuyết) + huā (hoa) = Bông hoa tuyết!' },
  wind: { zh: '微风', pinyin: 'wēi fēng', phonetic: 'uây phâng', exZh: '吹微风', exVi: 'Gió thổi mát rượi', tip: 'Fēng (Hán-Việt: phong) là cơn gió mát!' },
  umbrella: { zh: '雨伞', pinyin: 'yǔ sǎn', phonetic: 'ủy sản', exZh: '彩色雨伞', exVi: 'Cây dù nhiều màu', tip: 'Chữ 伞 nhìn giống hình cây dù mở ra nè!' },
  hot: { zh: '好热', pinyin: 'hǎo rè', phonetic: 'hảo rơ', exZh: '夏天好热', exVi: 'Mùa hè nóng quá', tip: 'Rè (Hán-Việt: nhiệt) là nóng!' },
  cold: { zh: '好冷', pinyin: 'hǎo lěng', phonetic: 'hảo lẩng', exZh: '冬天好冷', exVi: 'Mùa đông lạnh quá', tip: 'Lěng (Hán-Việt: lãnh) là lạnh!' },

  // --- CHẶNG 12: GÓC ĐỒ CHƠI VUI ---
  teddy: { zh: '泰迪熊', pinyin: 'tài dí xióng', phonetic: 'thai tí xúng', exZh: '可爱泰迪熊', exVi: 'Chú gấu bông dễ thương', tip: 'Xióng là chú gấu bông mềm mại!' },
  doll: { zh: '洋娃娃', pinyin: 'yáng wá wa', phonetic: 'dáng oa oa', exZh: '漂亮洋娃娃', exVi: 'Búp bê thật xinh', tip: 'Yáng wá wa là bạn búp bê đáng yêu!' },
  blocks: { zh: '积木', pinyin: 'jī mù', phonetic: 'chi mu', exZh: '搭积木', exVi: 'Xếp hình xây lâu đài', tip: 'Mù (mộc) là gỗ — đồ chơi xếp hình gỗ!' },
  kite: { zh: '风筝', pinyin: 'fēng zheng', phonetic: 'phâng châng', exZh: '放风筝', exVi: 'Thả cánh diều bay cao', tip: 'Fēng (gió) — cánh diều bay nhờ cơn gió!' },
  robot: { zh: '机器人', pinyin: 'jī qì rén', phonetic: 'chi chi rấn', exZh: '聪明机器人', exVi: 'Rô-bốt thông minh', tip: 'Jī qì rén là bạn người máy thân thiện!' },
  drum: { zh: '小鼓', pinyin: 'xiǎo gǔ', phonetic: 'xẻo củ', exZh: '敲小鼓', exVi: 'Gõ trống tùng tùng', tip: 'Gǔ (Hán-Việt: cổ) là cái trống vui tai!' },
  balloon: { zh: '气球', pinyin: 'qì qiú', phonetic: 'chi chiếu', exZh: '彩色气球', exVi: 'Bong bóng nhiều màu', tip: 'Qì (khí) + qiú (bóng) = Bong bóng bay!' },
  puzzle: { zh: '拼图', pinyin: 'pīn tú', phonetic: 'phin thú', exZh: '玩拼图', exVi: 'Chơi ghép tranh thông minh', tip: 'Pīn tú giúp bé rèn trí nhớ siêu giỏi!' },

  // --- CHẶNG 13: RAU CỦ & BỮA NGON ---
  carrot: { zh: '胡萝卜', pinyin: 'hú luó bo', phonetic: 'hú lúa pua', exZh: '甜胡萝卜', exVi: 'Củ cà rốt ngọt giòn', tip: 'Bạn Thỏ thích ăn Hú luó bo lắm!' },
  tomato: { zh: '西红柿', pinyin: 'xī hóng shì', phonetic: 'xi húng sư', exZh: '红西红柿', exVi: 'Quả cà chua đỏ mọng', tip: 'Xī hóng shì là cà chua giàu vitamin!' },
  corn: { zh: '玉米', pinyin: 'yù mǐ', phonetic: 'duy mỉ', exZh: '香甜玉米', exVi: 'Trái bắp vàng ngọt', tip: 'Yù mǐ (Hán-Việt: ngọc mễ) là trái bắp!' },
  broccoli: { zh: '西兰花', pinyin: 'xī lán huā', phonetic: 'xi lán hoa', exZh: '吃西兰花', exVi: 'Ăn bông cải xanh khỏe mạnh', tip: 'Xī lán huā trông như cây xanh nhỏ xíu!' },
  rice: { zh: '米饭', pinyin: 'mǐ fàn', phonetic: 'mỉ phan', exZh: '吃米饭', exVi: 'Ăn cơm trắng ngon miệng', tip: 'Mǐ (gạo) + fàn (cơm) = Bát cơm trắng!' },
  noodle: { zh: '面条', pinyin: 'miàn tiáo', phonetic: 'men théo', exZh: '吃面条', exVi: 'Ăn mì sợi nóng hổi', tip: 'Miàn tiáo là sợi mì dai ngon!' },
  cheese: { zh: '奶酪', pinyin: 'nǎi lào', phonetic: 'nải lao', exZh: '香香的奶酪', exVi: 'Phô mai béo thơm', tip: 'Nǎi (sữa) — phô mai làm từ sữa giàu canxi!' },
  ice_cream: { zh: '冰淇淋', pinyin: 'bīng qí lín', phonetic: 'ping chí lín', exZh: '甜冰淇淋', exVi: 'Cây kem mát lạnh', tip: 'Bīng (băng) — kem mát lạnh ngọt lịm!' },

  // --- CHẶNG 14: VẬN ĐỘNG & TÀI NĂNG (8 ĐỘNG TỪ CÓ VIDEO!) ---
  run: { zh: '跑步', pinyin: 'pǎo bù', phonetic: 'phảo pu', exZh: '快跑步', exVi: 'Chạy bộ thật nhanh', tip: 'Pǎo bù — chạy bộ giúp bé khỏe mạnh!' },
  jump: { zh: '跳高', pinyin: 'tiào gāo', phonetic: 'theo cao', exZh: '我会跳高', exVi: 'Con biết nhảy cao', tip: 'Tiào là nhảy, gāo là cao — bật nhảy lên nào!' },
  swim: { zh: '游泳', pinyin: 'yóu yǒng', phonetic: 'dấu dủng', exZh: '我会游泳', exVi: 'Con biết bơi lội', tip: 'Yóu yǒng — bơi lội cùng phao vịt vàng!' },
  dance: { zh: '跳舞', pinyin: 'tiào wǔ', phonetic: 'theo ủ', exZh: '开心跳舞', exVi: 'Nhảy múa thật vui', tip: 'Tiào (nhảy) + wǔ (múa) = Nhảy múa!' },
  read: { zh: '读书', pinyin: 'dú shū', phonetic: 'tú su', exZh: '一起读书', exVi: 'Cùng nhau đọc sách', tip: 'Dú (đọc) + shū (sách) = Đọc sách hay!' },
  draw: { zh: '画画', pinyin: 'huà huà', phonetic: 'hoa hoa', exZh: '开心画画', exVi: 'Vẽ tranh thật vui', tip: 'Huà huà (Hán-Việt: họa) là vẽ tranh!' },
  sing: { zh: '唱歌', pinyin: 'chàng gē', phonetic: 'chang cơ', exZh: '我爱唱歌', exVi: 'Con rất thích ca hát', tip: 'Chàng (xướng) + gē (ca) = Ca hát vang!' },
  sleep: { zh: '睡觉', pinyin: 'shuì jiào', phonetic: 'suây treo', exZh: '乖乖睡觉', exVi: 'Ngoan ngoãn đi ngủ nha', tip: 'Shuì jiào — chúc bé ngủ thật ngon!' },

  // --- CHẶNG 15: KHÁM PHÁ ĐẠI DƯƠNG ---
  whale: { zh: '鲸鱼', pinyin: 'jīng yú', phonetic: 'ching duy', exZh: '大鲸鱼', exVi: 'Chú cá voi khổng lồ', tip: 'Jīng yú phun vòi nước trên đại dương!' },
  dolphin: { zh: '海豚', pinyin: 'hǎi tún', phonetic: 'hải thuấn', exZh: '聪明海豚', exVi: 'Bạn cá heo thông minh', tip: 'Hǎi (hải) là biển — cá heo hiền lành!' },
  turtle: { zh: '海龟', pinyin: 'hǎi guī', phonetic: 'hải cuây', exZh: '小海龟', exVi: 'Chú rùa biển dễ thương', tip: 'Hǎi (biển) + guī (rùa) = Rùa biển!' },
  octopus: { zh: '章鱼', pinyin: 'zhāng yú', phonetic: 'chang duy', exZh: '八爪章鱼', exVi: 'Bạn bạch tuộc 8 vòi', tip: 'Zhāng yú có 8 chiếc xúc tu ngộ nghĩnh!' },
  crab: { zh: '螃蟹', pinyin: 'páng xiè', phonetic: 'pháng xia', exZh: '小红螃蟹', exVi: 'Chú cua đỏ bò ngang', tip: 'Páng xiè có 2 chiếc càng kẹp vui lắm!' },
  starfish: { zh: '海星', pinyin: 'hǎi xīng', phonetic: 'hải xing', exZh: '可爱海星', exVi: 'Sao biển 5 cánh', tip: 'Hǎi (biển) + xīng (sao) = Sao biển!' },
  shell: { zh: '贝壳', pinyin: 'bèi ké', phonetic: 'pây khở', exZh: '漂亮贝壳', exVi: 'Chiếc vỏ sò xinh', tip: 'Bèi ké áp tai nghe tiếng sóng biển!' },
  shark: { zh: '鲨鱼', pinyin: 'shā yú', phonetic: 'sa duy', exZh: '鲨鱼宝宝', exVi: 'Cá mập con Baby Shark', tip: 'Shā yú bǎo bao — Cá mập con đu đu!' },

  // --- CHẶNG 16: ƯỚC MƠ CỦA BÉ ---
  doctor: { zh: '医生', pinyin: 'yī shēng', phonetic: 'i sâng', exZh: '温柔的医生', exVi: 'Bác sĩ dịu hiền', tip: 'Yī shēng (Hán-Việt: y sinh) là bác sĩ!' },
  teacher: { zh: '老师', pinyin: 'lǎo shī', phonetic: 'lảo sư', exZh: '老师好！', exVi: 'Con chào thầy/cô ạ!', tip: 'Lǎo shī (Hán-Việt: lão sư) là thầy/cô giáo!' },
  police: { zh: '警察', pinyin: 'jǐng chá', phonetic: 'chỉnh chá', exZh: '勇敢的警察', exVi: 'Cảnh sát dũng cảm', tip: 'Jǐng chá (Hán-Việt: cảnh sát) bảo vệ mọi người!' },
  firefighter: { zh: '消防员', pinyin: 'xiāo fáng yuán', phonetic: 'xeo pháng duén', exZh: '英雄消防员', exVi: 'Lính cứu hỏa anh hùng', tip: 'Xiāo fáng yuán dũng cảm dập lửa!' },
  chef: { zh: '厨师', pinyin: 'chú shī', phonetic: 'chú sư', exZh: '开心厨师', exVi: 'Đầu bếp nấu ăn ngon', tip: 'Chú shī nấu thật nhiều món thơm ngon!' },
  pilot: { zh: '飞行员', pinyin: 'fēi xíng yuán', phonetic: 'phây xính duén', exZh: '聪明飞行员', exVi: 'Phi công tài giỏi', tip: 'Fēi xíng yuán lái máy bay trên bầu trời!' },
  farmer: { zh: '农民', pinyin: 'nóng mín', phonetic: 'núng mín', exZh: '勤劳的农民', exVi: 'Cô chú nông dân chăm chỉ', tip: 'Nóng mín nghe giống hệt “Nông dân” luôn!' },
  astronaut: { zh: '宇航员', pinyin: 'yǔ háng yuán', phonetic: 'ủy háng duén', exZh: '小小宇航员', exVi: 'Phi hành gia nhí khám phá vũ trụ', tip: 'Yǔ háng yuán bay vào không gian khám phá sao!' },
};

// Build full 140-word Chinese dictionary preserving all Pixar 3D photos, Veo MP4 videos, swatches & colors
export const WORDS_ZH = {};
for (const [id, base] of Object.entries(EN_WORDS)) {
  const z = ZH_WORD_MAP[id];
  if (z) {
    WORDS_ZH[id] = {
      ...base,
      en: z.zh,
      zh: z.zh,
      ipa: z.pinyin,
      pinyin: z.pinyin,
      phonetic: z.phonetic,
      letter: undefined, // No English A-Z badge in Chinese mode
      tip: z.tip,
      exampleEn: z.exZh,
      exampleVi: z.exVi,
      lang: 'zh',
    };
  } else {
    WORDS_ZH[id] = { ...base, lang: 'zh' };
  }
}

// Readings for sentence tokens that are not individual vocabulary entries.
const lessonTokenPinyin = new Map([
  ...Object.values(WORDS_ZH).filter(word => word.pinyin).map(word => [word.en, word.pinyin]),
  ['你', 'nǐ'], ['好', 'hǎo'], ['谢', 'xiè'], ['红', 'hóng'], ['蓝', 'lán'],
  ['个', 'ge'], ['可爱', 'kě ài'], ['的', 'de'], ['我', 'wǒ'], ['爱', 'ài'],
  ['喝', 'hē'], ['很', 'hěn'], ['大', 'dà'], ['开', 'kāi'], ['飞', 'fēi'],
  ['高高', 'gāo gāo'], ['下', 'xià'], ['雨', 'yǔ'], ['了', 'le'],
  ['玩', 'wán'], ['吃', 'chī'], ['会', 'huì'],
]);

export function getLessonTokenPinyin(token) {
  return lessonTokenPinyin.get(token) || chineseReading(token);
}

// Chinese sentence-builder phrases mapped cleanly to each unit's lessons
const ZH_LESSON_PHRASES = {
  u1_l1: [{ vi: 'Xin chào nha!', tokens: ['你', '好'], distractors: ['再见', '小猫'], emoji: '👋✨' }],
  u1_l4: [{ vi: 'Cảm ơn nhé!', tokens: ['谢', '谢'], tokenPinyin: ['xiè', 'xie'], distractors: ['你好', '鸡蛋'], emoji: '🙏✨' }],
  u2_l1: [{ vi: 'Quả táo đỏ!', tokens: ['红', '苹果'], distractors: ['蓝', '小猫'], emoji: '🍎✨' }],
  u2_l3: [{ vi: 'Một quả táo!', tokens: ['一', '个', '苹果'], tokenPinyin: ['yí'], distractors: ['三', '小狗'], emoji: '1️⃣🍎' }],
  u3_l3: [{ vi: 'Chú mèo nhỏ dễ thương!', tokens: ['可爱', '的', '小猫'], distractors: ['大象', '苹果'], emoji: '🐱💖' }],
  u4_l1: [{ vi: 'Con yêu Mẹ!', tokens: ['我', '爱', '妈妈'], distractors: ['爸爸', '小狗'], emoji: '💖👩' }],
  u4_l3: [{ vi: 'Con yêu Ba!', tokens: ['我', '爱', '爸爸'], distractors: ['妈妈', '苹果'], emoji: '💖👨' }],
  u5_l2: [{ vi: 'Con uống sữa!', tokens: ['我', '喝', '牛奶'], distractors: ['苹果', '小猫'], emoji: '🥛✨' }],
  u6_l3: [{ vi: 'Con rất vui vẻ!', tokens: ['我', '很', '开心'], distractors: ['难过', '太阳'], emoji: '😄🌟' }],
  u7_l3: [{ vi: 'Đôi mắt to tròn!', tokens: ['大', '眼睛'], distractors: ['小手', '苹果'], emoji: '👀✨' }],
  u8_l3: [{ vi: 'Cái nón màu đỏ!', tokens: ['红', '帽子'], distractors: ['鞋子', '小狗'], emoji: '🧢❤️' }],
  u9_l3: [{ vi: 'Mở cánh cửa ra!', tokens: ['开', '门'], distractors: ['椅子', '小床'], emoji: '🚪✨' }],
  u10_l3: [{ vi: 'Máy bay bay cao!', tokens: ['飞机', '飞', '高高'], distractors: ['小船', '苹果'], emoji: '✈️☁️' }],
  u11_l3: [{ vi: 'Trời đang đổ mưa!', tokens: ['下', '雨', '了'], distractors: ['太阳', '雪花'], emoji: '🌧️☂️' }],
  u12_l3: [{ vi: 'Chơi xếp hình nào!', tokens: ['玩', '积木'], distractors: ['小鼓', '气球'], emoji: '🧱🎉' }],
  u13_l3: [{ vi: 'Con ăn cơm trắng!', tokens: ['我', '吃', '米饭'], distractors: ['牛奶', '小猫'], emoji: '🍚😋' }],
  u14_l1: [{ vi: 'Con biết bơi lội!', tokens: ['我', '会', '游泳'], distractors: ['睡觉', '苹果'], emoji: '🏊‍♂️✨' }],
  u14_l2: [{ vi: 'Con rất thích ca hát!', tokens: ['我', '爱', '唱歌'], distractors: ['跑步', '小床'], emoji: '🎤🎵' }],
  u15_l3: [{ vi: 'Chú cá voi to lớn!', tokens: ['大', '鲸鱼'], distractors: ['螃蟹', '贝壳'], emoji: '🐳🌊' }],
  u16_l3: [{ vi: 'Con chào thầy/cô ạ!', tokens: ['老师', '好'], distractors: ['医生', '农民'], emoji: '👩‍🏫💖' }],
};

const ZH_UNIT_TITLE_OVERRIDES = {
  unit_1: {
    title: 'Chặng 1: Xin chào & Tiếng Trung đầu tiên',
    shortTitle: 'Xin chào & Cơ bản',
    subtitle: 'Bé học chào hỏi lễ phép (Nǐ hǎo, Xiè xie) và các từ đầu tiên',
  },
};

const ZH_LESSON_TITLE_OVERRIDES = {
  u1_l2: '4 Từ vựng quen thuộc đầu tiên',
  u1_l3: 'Trứng, Cá, Vịt và chú Ếch xanh',
};

export const UNITS_ZH = vocabularyPath.map(([topic, vocabulary, art], index) => {
  const ids = vocabulary.split(' ');
  const lessons = [];
  for (let i=0;i<ids.length;i+=4) {
    const wordIds = ids.slice(i,i+4);
    lessons.push({
      id:'zh_v2_'+(index+1)+'_'+(i/4+1),
      title:wordIds.map(id=>WORDS_ZH[id].vi).join(' · '),
      icon:WORDS_ZH[wordIds[0]].emoji, wordIds, xp:15, phrases:[],
    });
  }
  // Introduce sentences after the topic's vocabulary, using taught nouns.
  const phrases = Object.values(ZH_LESSON_PHRASES).flat().filter(phrase =>
    phrase.tokens.some(token => ids.some(id => WORDS_ZH[id].en === token)) &&
    phrase.tokens.every(token =>
      !Object.values(WORDS_ZH).some(w=>w.en===token) ||
      ids.some(id=>WORDS_ZH[id].en===token)));
  lessons.push({id:'zh_v2_'+(index+1)+'_review',title:'Ôn tập · '+topic,
    icon:'⭐',wordIds:ids,xp:20,isReview:true,phrases:phrases.slice(0,1)});
  return {...EN_UNITS[art-1], id:'zh_unit_'+(index+1),number:index+1,
    title:'Chặng '+(index+1)+': '+topic,shortTitle:topic,
    subtitle:'Chữ Hán và Pinyin · Nghe → nhận diện → đọc theo → ôn tập',lessons};
});

export function getWordsForLang(lang) {
  return lang === 'ja' ? WORDS_JA : lang === 'zh' ? WORDS_ZH : EN_WORDS;
}

export function getUnitsForLang(lang) {
  return lang === 'ja' ? UNITS_JA : lang === 'zh' ? UNITS_ZH : EN_UNITS;
}

export function getAllLessonsForLang(lang) {
  const units = getUnitsForLang(lang);
  const list = [];
  for (const unit of units) {
    for (const lesson of unit.lessons) {
      list.push({ ...lesson, unitId: unit.id, unitNumber: unit.number, unitColor: unit.color });
    }
  }
  return list;
}

export function getLessonByIdForLang(lessonId, lang) {
  return getAllLessonsForLang(lang).find((l) => l.id === lessonId) || null;
}

export function getUnitWordsForLang(unit, lang) {
  const dict = getWordsForLang(lang);
  const seen = new Set();
  const out = [];
  for (const lesson of unit.lessons) {
    for (const wid of lesson.wordIds) {
      if (!seen.has(wid) && dict[wid]) {
        seen.add(wid);
        out.push(dict[wid]);
      }
    }
  }
  return out;
}
