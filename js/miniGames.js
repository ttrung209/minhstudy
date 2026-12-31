import { shuffle } from './exercises.js';
import { awardXp, saveState, recordAnswer } from './storage.js';

export const games = {
  pop: { title: 'Bé đập bóng bay', icon: '/assets/words/balloon.jpg', hint: 'Nghe rồi chạm bóng có hình đúng' },
  find: { title: 'Tìm đồ vật', icon: '/assets/images/hub-hunt.jpg', hint: 'Tìm món đồ đang được tô sáng trong danh sách' },
  shop: { title: 'Bé đi siêu thị', icon: '/assets/images/unit-food.jpg', hint: 'Nghe rồi chọn từng món theo thứ tự' },
};

const totalRounds = 21;
const findBackdrops = ['toys', 'home', 'school', 'vehicles', 'animals', 'ocean'];

const toys = ['ball', 'teddy', 'drum', 'robot', 'doll', 'kite', 'blocks', 'balloon', 'puzzle'];
const household = ['book', 'pencil', 'bag', 'umbrella', 'bed', 'chair', 'table', 'door', 'lamp', 'clock', 'cup', 'spoon'];
const clothing = ['hat', 'shirt', 'dress', 'pants', 'shoe', 'sock', 'glasses', 'jacket'];
const vehicles = ['car', 'bus', 'bike', 'train', 'plane', 'boat', 'truck', 'rocket'];
const foods = ['apple', 'banana', 'orange_fruit', 'grape', 'watermelon', 'milk', 'water', 'cake', 'bread',
  'egg', 'carrot', 'tomato', 'corn', 'broccoli', 'rice', 'noodle', 'cheese', 'ice_cream'];
const objects = [...toys, ...household, ...clothing, ...vehicles];
const gameWords = {
  find: objects,
  shop: foods,
  pop: [
    ...objects, ...foods,
    'cat', 'dog', 'fish', 'duck', 'frog', 'bird', 'pig', 'cow', 'chicken', 'lion', 'elephant', 'monkey', 'rabbit',
    'mom', 'dad', 'baby', 'family', 'grandma', 'grandpa', 'brother', 'sister',
    'star', 'sun', 'moon', 'tree', 'flower', 'rain', 'cloud', 'rainbow', 'snow', 'wind', 'hot', 'cold',
    'eye', 'nose', 'mouth', 'ear', 'hand', 'foot', 'hair', 'tooth',
    'happy', 'sad', 'sleepy', 'run', 'jump', 'swim', 'dance', 'read', 'draw', 'sing', 'sleep',
    'whale', 'dolphin', 'turtle', 'octopus', 'crab', 'starfish', 'shell', 'shark',
    'doctor', 'teacher', 'police', 'firefighter', 'chef', 'pilot', 'farmer', 'astronaut',
  ],
};

export function openGame(mode, overlay, state, words, sound, onClose, { onRoundComplete } = {}) {
  const game = games[mode];
  const picture = id => `<img class="game-item" src="${words[id].photo}" alt="" decoding="async" />`;
  const catalog = gameWords[mode];
  const shopping = mode === 'shop';
  let upcomingWords = shuffle(catalog);
  let round = 0;
  let board, targets, found;
  let difficulty = 0;
  function nextRound() {
    if (round === totalRounds) {
      round = 0;
      upcomingWords = shuffle(catalog);
    }
    round++;
    difficulty = Math.floor((round - 1) / 4);
    const boardSize = Math.min(catalog.length, (shopping ? 6 : 7) + difficulty);
    const targetCount = (mode === 'pop' ? 5 : 3) + difficulty;
    targets = upcomingWords.splice(0, targetCount);
    if (targets.length < targetCount) {
      const nextCycle = shuffle(catalog);
      const eligible = nextCycle.filter(id => !targets.includes(id));
      const extra = eligible.slice(0, targetCount - targets.length);
      upcomingWords = nextCycle.filter(id => !extra.includes(id));
      targets.push(...extra);
    }
    const distractors = shuffle(catalog.filter(id => !targets.includes(id)));
    board = shuffle([...targets, ...distractors.slice(0, boardSize - targetCount)]);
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
      if (!onRoundComplete) state.lastCompletedGame[state.lang] = mode;
      saveState(state);
      sound.playCelebration();
      if (onRoundComplete) {
        onRoundComplete();
        return;
      }
      area.innerHTML = `<h2>🎉 ${round === totalRounds ? 'Hoàn thành cả ' + totalRounds + ' vòng' : 'Hoàn thành vòng ' + round} · +10 XP</h2>
        <p>${targets.map(id => words[id].en + (state.lang === 'en' ? '' : ' (' + words[id].ipa + ')')).join(' · ')}</p>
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
    if (state.lang === 'ja') sound.prefetchJapanese(remaining.map(id => words[id].en));
    const popping = mode === 'pop';
    const finding = mode === 'find';
    const backdrop = findBackdrops[(round - 1) % findBackdrops.length];
    const options = popping
      ? shuffle([target, ...shuffle(catalog.filter(id => id !== target && !found.has(id))).slice(0, 3 + difficulty)])
      : board;
    area.innerHTML = `
      <h3>${game.hint}</h3>
      <p class="game-round-number">Vòng ${round}/${totalRounds}</p>
      <div class="game-list">
        ${(popping ? [target] : targets).map((id, index) => {
          const waiting = shopping && id !== target;
          const label = found.has(id) ? '✓' : waiting ? `${index + 1}.` : '🔊';
          return `<button data-hear="${id}" ${(finding || shopping) && id === target ? 'aria-current="true"' : ''}
            ${waiting ? 'disabled' : ''}>${label} ${words[id].en}${['ja','zh'].includes(state.lang) ? '<small class="ja-reading">' + words[id].ipa + '</small>' : ''}</button>`;
        }).join('')}
      </div>
      <div class="game-board game-${mode}${popping && options.length > 4 ? ' game-pop--dense' : ''}"
        ${finding ? `style="--find-backdrop: url('/assets/images/unit-${backdrop}.jpg')"` : ''}>
        ${options.map(id => `
          <button data-pick="${id}" aria-label="${words[id].vi}" ${found.has(id) ? 'disabled' : ''}>
            ${found.has(id) ? '✓' : picture(id)}
          </button>`).join('')}
      </div>
      ${shopping ? `<p>Giỏ hàng (${found.size}/${targets.length}) ${[...found].map(picture).join(' ')}</p>` : ''}
      <p role="status"${finding || shopping ? ' class="game-feedback"' : ''}></p>`;
    area.querySelectorAll('[data-hear]').forEach(button => {
      button.onclick = () => sound.speak(words[button.dataset.hear].en);
    });
    area.querySelectorAll('[data-pick]').forEach(button => {
      button.onclick = () => {
        const id = button.dataset.pick;
        const correct = id === target;
        recordAnswer(state, target, 'game', correct);
        if (!correct) {
          sound.playWrong();
          const feedback = area.querySelector('[role=status]');
          if (finding) {
            const wrongWord = document.createElement('mark');
            wrongWord.textContent = words[id].en + ' (' + words[id].ipa + ')';
            feedback.replaceChildren('Đây là ', wrongWord, '. Bé tìm ' + words[target].en + ' (' + words[target].ipa + ')' + ' nhé!');
          } else {
            feedback.textContent = 'Đây là ' + words[id].en + ' (' + words[id].ipa + ')' + '. Bé tìm ' + words[target].en + ' (' + words[target].ipa + ')' + ' trước nhé!';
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
