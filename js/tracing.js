import { saveState } from './storage.js';
import { FOUR_TONES_DEMO, PINYIN_DECK } from './phonicsDataZh.js';
import { shuffle } from './exercises.js';

// Center lines in a 100 × 100 writing square. Each M starts a new stroke.
const hanzi = {
  一:'M15 50H85', 二:'M28 28H72M14 74H86', 三:'M22 20H78M28 48H72M12 80H88',
  十:'M15 39H85M50 12V88', 人:'M49 13Q48 60 12 84M48 34Q62 70 87 84',
  大:'M15 38H85M50 10Q51 65 12 87M50 38Q62 74 88 87',
  口:'M22 23V80M22 23H78V80M22 77H78',
  日:'M27 14V86M27 14H73V86M27 48H73M27 83H73',
  目:'M27 12V88M27 12H73V88M27 36H73M27 60H73M27 85H73',
  田:'M17 19V83M17 19H83V83M17 50H83M50 19V80M17 80H83',
  中:'M15 30V66M15 30H85V66M15 62H85M50 10V90',
  山:'M50 12V77M17 35V77H83M83 35V83',
  木:'M14 36H86M50 10V90M48 37Q33 66 11 79M52 37Q67 68 89 79',
  水:'M50 10V85L39 80M13 38H36Q30 64 10 77M82 24L57 47M51 32Q65 68 90 78',
  火:'M18 32L27 51M81 26L64 46M50 10Q53 72 12 87M50 39Q59 72 88 86',
  土:'M22 37H78M50 12V78M12 78H88', 王:'M18 19H82M24 48H76M50 19V80M12 80H88',
  天:'M23 17H77M14 42H86M50 17Q51 70 12 87M51 42Q66 77 88 87',
  小:'M50 12V84L39 80M28 37L13 70M70 37L87 69',
  上:'M43 12V80M43 40H76M12 80H88', 下:'M12 20H88M47 20V88M53 39L77 59',
  工:'M20 22H80M50 22V78M11 78H89',
  八:'M36 25Q32 57 11 80M59 19Q66 60 89 80',
  川:'M20 16Q24 68 11 84M48 20V74M80 12V87',
  白:'M46 9L36 24M23 24V87M23 24H77V87M23 54H77M23 83H77',
  月:'M29 13Q32 69 16 87M29 13H75V86L63 82M30 37H75M29 60H75',
  子:'M23 18H75L49 40M49 40Q60 97 36 81M11 52H89',
  女:'M44 11L24 57Q59 65 80 87M71 35Q63 78 14 88M10 35H90',
  牛:'M32 12L17 40M26 24H78M11 51H89M51 10V90',
  午:'M32 12L16 38M26 24H78M11 51H89M51 24V90',
};
const latin = {
  A:'M50 14L19 82M50 14L81 82M30 57H70', B:'M27 15V82M27 15H48C81 15 81 47 48 47H27M27 47H50C85 47 85 82 50 82H27',
  C:'M77 25C10 -19 10 119 77 72', D:'M26 15V82M26 15C94 10 94 87 26 82',
  E:'M27 15V82M27 15H75M27 48H67M27 82H75', F:'M27 15V82M27 15H75M27 48H67',
  G:'M76 24C12 -16 9 108 76 76V51H52', H:'M23 15V82M77 15V82M23 48H77',
  I:'M27 15H73M50 15V82M27 82H73', J:'M69 15V61Q67 99 25 73',
  K:'M24 15V82M75 15L24 53M45 38L77 82', L:'M26 15V82H74',
  M:'M16 82V15L50 57L84 15V82', N:'M23 82V15L77 82V15',
  O:'M50 15C10 15 10 82 50 82C90 82 90 15 50 15',
  P:'M27 15V82M27 15H50C86 15 86 51 50 51H27',
  Q:'M50 15C10 15 10 79 50 79C90 79 90 15 50 15M56 61L81 86',
  R:'M27 15V82M27 15H50C86 15 86 51 50 51H27M49 51L77 82',
  S:'M74 23C34 -4 3 39 49 48C97 56 67 103 23 74',
  T:'M20 15H80M50 15V82', U:'M23 15V57C23 91 77 91 77 57V15',
  V:'M18 15L50 82L82 15', W:'M11 15L30 82L50 34L70 82L89 15',
  X:'M22 15L78 82M78 15L22 82', Y:'M22 15L50 48L78 15M50 48V82',
  Z:'M22 15H78L22 82H78',
  a:'M70 51C70 20 25 20 25 51C25 83 70 83 70 51M70 30V74',
  b:'M28 10V74M28 51C28 21 73 21 73 51C73 82 28 82 28 51',
  c:'M70 35C19 4 19 99 70 67',d:'M72 10V74M72 51C72 21 27 21 27 51C27 82 72 82 72 51',
  e:'M26 51H73C73 21 26 21 26 51Q27 85 69 68',
  f:'M70 15Q42 1 42 30V75M25 36H65',
  g:'M71 49C71 20 27 20 27 49C27 77 71 77 71 49M71 29V72Q69 99 30 86',
  h:'M28 10V74M28 48Q60 8 71 45V74',i:'M50 32V74M50 12V14',
  j:'M58 32V76Q58 96 34 87M58 12V14',k:'M29 10V74M69 30L29 55M46 45L72 74',
  l:'M50 10V74',m:'M14 30V74M14 47Q34 12 50 42V74M50 47Q70 12 86 42V74',
  n:'M28 30V74M28 48Q60 8 71 45V74',o:'M50 29C18 29 18 74 50 74C82 74 82 29 50 29',
  p:'M28 30V90M28 51C28 21 73 21 73 51C73 82 28 82 28 51',
  q:'M72 30V90M72 51C72 21 27 21 27 51C27 82 72 82 72 51',
  r:'M32 30V74M32 49Q45 25 68 31',s:'M68 34C37 15 13 46 50 51C85 56 61 87 29 68',
  t:'M43 13V62Q43 80 65 70M24 34H66',u:'M28 30V59Q33 90 72 59M72 30V74',
  v:'M25 30L50 74L75 30',w:'M11 30L31 74L50 41L69 74L89 30',
  x:'M28 30L72 74M72 30L28 74',y:'M25 30L50 72M75 30L41 90',z:'M28 30H72L28 74H72',
};

export function tracing(area, state, sound) {
  const alphabet = state.lang === 'zh' ? hanzi : latin;
  const letters = Object.keys(alphabet);
  let index = 0;
  function draw() {
    const letter = letters[index];
    const strokes = alphabet[letter].match(/M[^M]+/g);
    area.innerHTML = `<div class="study-row">
      <button data-prev>‹</button>
      <select aria-label="Chọn chữ">${letters.map(ch => `<option ${ch === letter ? 'selected' : ''}>${ch} ${state.traced.includes(ch) ? '✓' : ''}</option>`).join('')}</select>
      <button data-next>›</button><button data-hear>🔊 Nghe</button>
      </div>
      <p>Chạm chấm xanh rồi tô theo từng nét.</p>
      <svg class="trace-pad" viewBox="0 0 100 100" aria-label="Tập viết ${letter}">
        ${strokes.map(d => `<path d="${d}"/>`).join('')}
        <polyline/><circle r="4"/>
      </svg>
      <p role="status"></p>
      <div class="study-row"><button data-demo>Xem mẫu</button><button data-reset>Viết lại</button><button data-forward>Chữ tiếp ›</button></div>`;
    const pad = area.querySelector('.trace-pad');
    const paths = [...pad.querySelectorAll('path')];
    const ink = pad.querySelector('polyline');
    const dot = pad.querySelector('circle');
    const status = area.querySelector('[role=status]');
    const samples = paths.map(path => {
      const length = path.getTotalLength();
      const count = Math.ceil(length / 3);
      return Array.from({length: count + 1}, (_, i) => path.getPointAtLength(i * length / count));
    });
    let stroke = 0;
    let progress = 0;
    let points = [];
    let pointer = null;
    function guide() {
      ink.removeAttribute('points');
      if (stroke === paths.length) {
        dot.style.display = 'none';
        status.textContent = 'Viết xong chữ ' + letter + ' rồi! ⭐';
        sound.playCorrect();
        if (!state.traced.includes(letter)) {
          state.traced.push(letter);
          saveState(state);
        }
        return;
      }
      const start = samples[stroke][0];
      dot.setAttribute('cx', start.x);
      dot.setAttribute('cy', start.y);
      status.textContent = 'Nét ' + (stroke + 1) + ' / ' + paths.length;
    }
    guide();
    function trace(event) {
      if (pointer !== event.pointerId) return;
      const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(pad.getScreenCTM().inverse());
      const line = samples[stroke];
      const distance = p => Math.hypot(p.x - point.x, p.y - point.y);
      let nearest = progress;
      for (let i = progress; i <= Math.min(line.length - 1, progress + 7); i++) {
        if (distance(line[i]) < distance(line[nearest])) nearest = i;
      }
      if (distance(line[nearest]) > 10 || (!points.length && distance(line[0]) > 9)) {
        pointer = null;
        ink.removeAttribute('points');
        status.textContent = 'Bé bắt đầu từ chấm xanh và đi theo nét xám nhé.';
        return;
      }
      progress = nearest;
      points.push(point.x + ',' + point.y);
      ink.setAttribute('points', points.join(' '));
    }
    pad.onpointerdown = event => {
      if (stroke === paths.length || pointer !== null) return;
      pointer = event.pointerId;
      pad.setPointerCapture(pointer);
      points = [];
      progress = 0;
      trace(event);
    };
    pad.onpointermove = trace;
    pad.onpointercancel = () => { pointer = null; ink.removeAttribute('points'); };
    pad.onpointerup = event => {
      trace(event);
      if (pointer !== event.pointerId) return;
      pointer = null;
      const line = samples[stroke];
      if (progress >= line.length - 2) {
        paths[stroke++].classList.add('traced');
        guide();
      } else {
        ink.removeAttribute('points');
        status.textContent = 'Tô đến cuối nét nhé!';
      }
    };
    const move = step => { index = (index + step + letters.length) % letters.length; draw(); };
    area.querySelector('select').onchange = e => { index = e.target.selectedIndex; draw(); };
    area.querySelector('[data-prev]').onclick = () => move(-1);
    area.querySelector('[data-next]').onclick = area.querySelector('[data-forward]').onclick = () => move(1);
    area.querySelector('[data-reset]').onclick = draw;
    area.querySelector('[data-hear]').onclick = () => sound.speak(letter);
    area.querySelector('[data-demo]').onclick = () => {
      paths.forEach((path,i) => {
        path.getAnimations().forEach(a => a.cancel());
        const length = path.getTotalLength();
        path.animate([{strokeDashoffset:length},{strokeDashoffset:0}], {
          duration: 820, delay: i * 850, fill: 'backwards',
        }).onfinish = () => path.style.strokeDasharray = '';
        path.style.strokeDasharray = length;
      });
    };
  }
  draw();
}

export function tones(area, state, sound) {
  let pinyin = false;
  const examples = PINYIN_DECK.map(item => item.letter === 'o' ? { ...item, word: '喔喔' } : item);
  let queue;
  function start(usePinyin) {
    pinyin = usePinyin;
    index = 0;
    correct = 0;
    queue = pinyin ? shuffle(examples).slice(0, 5) : shuffle(FOUR_TONES_DEMO);
    ask();
  }
  let index = 0;
  let correct = 0;
  function ask() {
    const target = queue[index];
    const options = pinyin
      ? shuffle([target, ...shuffle(examples.filter(item => item !== target)).slice(0, 3)])
      : FOUR_TONES_DEMO;
    area.innerHTML = `<div class="study-row">
      <button data-mode="tone" aria-pressed="${!pinyin}">4 thanh</button>
      <button data-mode="pinyin" aria-pressed="${pinyin}">Pinyin</button></div>
      <div class="study-box"><h3>Nghe và chọn ${pinyin ? 'Pinyin' : 'thanh'} · ${index + 1}/${queue.length}</h3>
      <button data-play>🔊 Nghe lại</button>
      <div class="tone-grid">${options.map((t, i) => `<button style="color:${t.color || '#243e70'};background:${t.bg}" data-tone="${i+1}">${pinyin ? t.pinyin : t.syl + ' ' + t.mark}</button>`).join('')}</div>
      <p role="status"></p><button hidden data-next>Tiếp tục</button></div>`;
    area.querySelectorAll('[data-mode]').forEach(btn => btn.onclick = () => start(btn.dataset.mode === 'pinyin'));
    area.querySelector('[data-play]').onclick = () => sound.speak(pinyin ? target.word : target.speak);
    area.querySelector('[data-play]').click();
    area.querySelectorAll('[data-tone]').forEach(btn => btn.onclick = () => {
      const ok = options[Number(btn.dataset.tone)-1] === target;
      if (ok) { correct++; sound.playCorrect(); } else sound.playWrong();
      area.querySelectorAll('[data-tone]').forEach(b => b.disabled = true);
      area.querySelector('[role=status]').textContent = (ok ? 'Đúng rồi! ' : 'Nghe lại nhé! ') + (pinyin ? target.word + ' · ' + target.pinyin : target.hanzi + ' · ' + target.syl) + ' · ' + target.vi;
      area.querySelector('[data-next]').hidden = false;
    });
    area.querySelector('[data-next]').onclick = () => {
      if (++index < queue.length) return ask();
      const key = pinyin ? 'pinyinBest' : 'toneBest';
      state[key] = Math.max(state[key] || 0, correct);
      saveState(state);
      area.innerHTML = `<h3>Đúng ${correct}/${queue.length} · Tốt nhất ${state[key]}/${queue.length}</h3><button>Chơi lại</button>`;
      area.querySelector('button').onclick = () => start(pinyin);
    };
  }
  start(false);
}
