import { shuffle } from './exercises.js';
import { awardXp, saveState, recordAnswer } from './storage.js';

export const games = {
  pop: { title: 'Bé đập bóng bay', icon: '/assets/words/balloon.jpg', hint: 'Nghe rồi chạm bóng có hình đúng' },
  find: { title: 'Tìm đồ vật', icon: '/assets/images/hub-hunt.jpg', hint: 'Tìm món đồ đang được tô sáng trong danh sách' },
  shop: { title: 'Bé đi siêu thị', icon: '/assets/images/unit-food.jpg', hint: 'Mua các món trong danh sách' },
};

const toys = ['ball', 'teddy', 'drum', 'robot', 'doll', 'car', 'kite', 'book', 'hat', 'bag', 'umbrella', 'train'];
const totalRounds = 21;
const findBackdrops = ['toys', 'home', 'school', 'vehicles', 'animals', 'ocean'];
const foods = ['apple', 'banana', 'grape', 'milk', 'bread', 'egg', 'carrot', 'cheese', 'cake', 'corn'];

export function openGame(mode, overlay, state, words, sound, onClose) {
  const game = games[mode];
  const picture = id => `<img class="game-item" src="${words[id].photo}" alt="" decoding="async" />`;
  const catalog = mode === 'shop' ? foods : toys;
  let round = 0;
  let board, targets, found;
  let difficulty = 0;
  function nextRound() {
    const previous = round < totalRounds ? targets || [] : [];
    if (round === totalRounds) round = 0;
    round++;
    difficulty = Math.floor((round - 1) / 4);
    const boardSize = Math.min(catalog.length, (mode === 'shop' ? 6 : 7) + difficulty);
    const targetCount = (mode === 'pop' ? 5 : 3) + difficulty;
    board = shuffle(catalog).slice(0, boardSize);
    const fresh = shuffle(board.filter(id => !previous.includes(id)));
    const repeats = shuffle(board.filter(id => previous.includes(id)));
    targets = shuffle([...fresh, ...repeats].slice(0, targetCount));
    found = new Set();
    area.scrollTop = 0;
    draw();
  }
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
      area.innerHTML = `<h2>🎉 ${round === totalRounds ? 'Hoàn thành cả ' + totalRounds + ' vòng' : 'Hoàn thành vòng ' + round} · +10 XP</h2>
        <p>${targets.map(id => words[id].en).join(' · ')}</p>
        <div class="game-round-actions">
          <button class="btn-3d btn-green" data-next-round>${round === totalRounds ? 'Chơi lại từ vòng 1' : 'Vòng tiếp theo →'}</button>
          <button class="btn-3d btn-blue" data-exit-game>Về trang học</button>
        </div>`;
      area.querySelector('[data-next-round]').onclick = nextRound;
      area.querySelector('[data-exit-game]').onclick = onClose;
      area.scrollTop = 0;
      area.querySelector('[data-next-round]').focus({ preventScroll: true });
      return;
    }
    const target = remaining[0];
    const popping = mode === 'pop';
    const finding = mode === 'find';
    const backdrop = findBackdrops[(round - 1) % findBackdrops.length];
    const options = popping
      ? shuffle([target, ...shuffle(board.filter(id => id !== target)).slice(0, 3 + difficulty)])
      : board;
    area.innerHTML = `
      <h3>${game.hint}</h3>
      <p class="game-round-number">Vòng ${round}/${totalRounds}</p>
      <div class="game-list">
        ${(popping ? [target] : targets).map(id => `
          <button data-hear="${id}" ${finding && id === target ? 'aria-current="true"' : ''}>${found.has(id) ? '✓' : '🔊'} ${words[id].en}</button>
        `).join('')}
      </div>
      <div class="game-board game-${mode}${popping && options.length > 4 ? ' game-pop--dense' : ''}"
        ${finding ? `style="--find-backdrop: url('/assets/images/unit-${backdrop}.jpg')"` : ''}>
        ${options.map(id => `
          <button data-pick="${id}" aria-label="${words[id].vi}" ${found.has(id) ? 'disabled' : ''}>
            ${found.has(id) ? '✓' : picture(id)}
          </button>`).join('')}
      </div>
      <p role="status"${finding ? ' class="game-find-feedback"' : ''}>${mode === 'shop' ? 'Giỏ hàng (' + found.size + '/' + targets.length + ') ' + [...found].map(picture).join(' ') : ''}</p>`;
    area.querySelectorAll('[data-hear]').forEach(button => {
      button.onclick = () => sound.speak(words[button.dataset.hear].en);
    });
    area.querySelectorAll('[data-pick]').forEach(button => {
      button.onclick = () => {
        const id = button.dataset.pick;
        const correct = mode === 'shop' ? remaining.includes(id) : id === target;
        recordAnswer(state, correct ? id : target, 'game', correct);
        if (!correct) {
          sound.playWrong();
          const feedback = area.querySelector('[role=status]');
          if (finding) {
            const wrongWord = document.createElement('mark');
            wrongWord.textContent = words[id].en;
            feedback.replaceChildren('Đây là ', wrongWord, '. Bé tìm ' + words[target].en + ' nhé!');
          } else {
            feedback.textContent = mode === 'shop'
              ? 'Đây là ' + words[id].en + '. Bé xem lại danh sách nhé!'
              : 'Đây là ' + words[id].en + '. Bé tìm ' + words[target].en + ' nhé!';
          }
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
  nextRound();
}
