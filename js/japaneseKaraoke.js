import { KARAOKE_SONGS } from './phonicsData.js';
const lyrics = [
    ['ほしよ、やさしく、そばにいて。','Hoshi yo, yasashiku, soba ni ite.','Sao ơi, dịu dàng ở bên nhé.'],
    ['ねむる、こねこを、てらしてね。','Nemuru, koneko o, terashite ne.','Hãy soi sáng mèo con đang ngủ.'],
    ['そらで、おはなに、なるのかな。','Sora de, ohana ni, naru no kana.','Trên trời, sao hóa thành hoa chăng?'],
    ['あした、えがおで、またあおう。','Ashita, egao de, mata aō.','Ngày mai lại gặp nhau với nụ cười nhé.'],
  ];

const twinkle = KARAOKE_SONGS.find(song => song.id === 'twinkle');
export const KARAOKE_SONGS_JA = [{
  id:'ja_star',title:'ほしのうた · Hoshi no uta',viTitle:'Ngôi sao dịu dàng',
  emoji:'⭐',photo:'/assets/words/star.jpg?v=37',category:'classic',tag:'Lời Nhật mới',
  bg:'linear-gradient(135deg,#312e81,#7853c9)',mixedVocal:true,
  lines:[0,1,2,3,0,1].map((verse,i)=>({
    en:lyrics[verse][0],pinyin:lyrics[verse][1],vi:lyrics[verse][2],
    notes:twinkle.lines[i<4?i:i-4].notes.map(([hz,dur])=>[hz,dur*1.15]),
    cues:[{text:lyrics[verse][0],n:7}],
  })),
}];

