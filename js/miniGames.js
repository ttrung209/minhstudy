import { shuffle } from './exercises.js';
import { awardXp, saveState, recordAnswer } from './storage.js';

export const games = {
  pop: { title: 'Bé đập bóng bay', icon: '/assets/words/balloon.jpg', hint: 'Nghe rồi chạm bóng có hình đúng' },
  find: { title: 'Tìm đồ vật', icon: '/assets/images/hub-hunt.jpg', hint: 'Tìm 3 món trong phòng đồ chơi' },
  shop: { title: 'Bé đi siêu thị', icon: '/assets/images/unit-food.jpg', hint: 'Mua đúng 3 món trong danh sách' },
};

const toys = ['ball', 'teddy', 'drum', 'robot', 'doll', 'car', 'kite', 'book', 'hat', 'bag', 'umbrella', 'train'];
const foods = ['apple', 'banana', 'grape', 'milk', 'bread', 'egg', 'carrot', 'cheese', 'cake', 'corn'];

export function openGame(mode, overlay, state, words, sound, onClose) {
  const game = games[mode];
  const picture = id => `<img class="game-item" src="${words[id].photo}" alt="" decoding="async" />`;
  const board = shuffle(mode === 'shop' ? foods : toys).slice(0, mode === 'shop' ? 9 : 12);
  const targets = shuffle(board).slice(0, mode === 'pop' ? 5 : 3);
  const found = new Set();
  overlay.classList.remove('hidden');
  overlay.innerHTML = `
    <div class="lesson-shell">
      <div class="wl-topbar">
        <button id="wl-close" class="lesson-close-btn" aria-label="Đóng">✕</button>
        <strong class="game-title"><img src="${game.icon}" alt=""> ${game.title}</strong>
        <strong id="game-score"></strong>
      </div>
      <div class="wl-scroll game-area"></div>
    </div>`;
  const area = overlay.querySelector('.game-area');
  overlay.querySelector('#wl-close').onclick = onClose;

  function draw() {
    overlay.querySelector('#game-score').textContent = found.size + '/' + targets.length;
    const remaining = targets.filter(id => !found.has(id));
    if (!remaining.length) {
      awardXp(state, 10);
      saveState(state);
      sound.playCelebration();
      area.innerHTML = `<h2>🎉 Bé giỏi quá! +10 XP</h2>
        <p>${targets.map(id => picture(id) + ' ' + words[id].en).join(' · ')}</p>
        <button class="btn-3d btn-green">Về trang học</button>`;
      area.querySelector('button').onclick = onClose;
      return;
    }
    const target = remaining[0];
    const popping = mode === 'pop';
    const options = popping
      ? shuffle([target, ...shuffle(board.filter(id => id !== target)).slice(0, 3)])
      : board;
    area.innerHTML = `
      <h3>${game.hint}</h3>
      <div class="game-list">
        ${(popping ? [target] : targets).map(id => `
          <button data-hear="${id}">${found.has(id) ? '✓' : '🔊'} ${words[id].en}</button>
        `).join('')}
      </div>
      <div class="game-board game-${mode}">
        ${options.map(id => `
          <button data-pick="${id}" aria-label="${words[id].vi}" ${found.has(id) ? 'disabled' : ''}>
            ${found.has(id) ? '✓' : picture(id)}
          </button>`).join('')}
      </div>
      <p role="status">${mode === 'shop' ? 'Giỏ hàng (' + found.size + '/3) ' + [...found].map(picture).join(' ') : ''}</p>`;
    area.querySelectorAll('[data-hear]').forEach(button => {
      button.onclick = () => sound.speak(words[button.dataset.hear].en);
    });
    area.querySelectorAll('[data-pick]').forEach(button => {
      button.onclick = () => {
        const id = button.dataset.pick;
        const correct = popping ? id === target : remaining.includes(id);
        recordAnswer(state, correct ? id : target, 'game', correct);
        if (!correct) {
          sound.playWrong();
          area.querySelector('[role=status]').textContent = 'Đây là ' + words[id].en + '. Thử lại nhé!';
          return;
        }
        sound.stopSpeech();
        sound.playCorrect();
        found.add(id);
        if (popping) {
          area.querySelectorAll('[data-pick]').forEach(item => item.disabled = true);
          button.classList.add('is-popped');
          setTimeout(() => {
            if (area.isConnected) draw();
          }, 280);
        } else {
          draw();
        }
      };
    });
    sound.speak(words[target].en);
  }
  draw();
}
