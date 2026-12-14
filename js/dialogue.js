import { awardXp, saveState } from './storage.js';
import { matchesSpeech } from './progress.js';

const scenes = [
  {
    title: 'Mua trái cây', art: 'unit-food',
    question: ['What fruit would you like?', '你想买什么水果？', 'Con muốn mua trái cây gì?', 'Nǐ xiǎng mǎi shénme shuǐguǒ?'],
    choices: [
      [['Apples, please!', '我要苹果。', 'Con muốn táo.', 'Wǒ yào píngguǒ.'], ['Red or green apples?', '红苹果还是青苹果？', 'Táo đỏ hay táo xanh?', 'Hóng píngguǒ háishi qīng píngguǒ?'],
        [['Red apples.', '红苹果。', 'Táo đỏ.', 'Hóng píngguǒ.'], ['Green apples.', '青苹果。', 'Táo xanh.', 'Qīng píngguǒ.']]],
      [['Bananas, please!', '我要香蕉。', 'Con muốn chuối.', 'Wǒ yào xiāngjiāo.'], ['How many bananas?', '你要几根香蕉？', 'Con muốn mấy quả chuối?', 'Nǐ yào jǐ gēn xiāngjiāo?'],
        [['Two bananas.', '两根香蕉。', 'Hai quả chuối.', 'Liǎng gēn xiāngjiāo.'], ['Three bananas.', '三根香蕉。', 'Ba quả chuối.', 'Sān gēn xiāngjiāo.']]],
    ],
  },
  {
    title: 'Đi sở thú', art: 'unit-animals',
    question: ['Who shall we visit?', '我们去看谁？', 'Mình đi thăm bạn nào?', 'Wǒmen qù kàn shéi?'],
    choices: [
      [['The elephant!', '大象！', 'Bạn voi!', 'Dàxiàng!'], ['What is the elephant doing?', '大象在做什么？', 'Voi đang làm gì?', 'Dàxiàng zài zuò shénme?'],
        [['It is eating.', '它在吃东西。', 'Bạn ấy đang ăn.', 'Tā zài chī dōngxi.'], ['It is drinking.', '它在喝水。', 'Bạn ấy đang uống nước.', 'Tā zài hē shuǐ.']]],
      [['The monkey!', '猴子！', 'Bạn khỉ!', 'Hóuzi!'], ['Where is the monkey?', '猴子在哪里？', 'Khỉ ở đâu?', 'Hóuzi zài nǎlǐ?'],
        [['In the tree.', '在树上。', 'Trên cây.', 'Zài shù shang.'], ['On the grass.', '在草地上。', 'Trên cỏ.', 'Zài cǎodì shang.']]],
    ],
  },
  {
    title: 'Ở lớp học', art: 'unit-school',
    question: ['What do you want to do?', '你想做什么？', 'Con muốn làm gì?', 'Nǐ xiǎng zuò shénme?'],
    choices: [
      [['I want to draw.', '我想画画。', 'Con muốn vẽ.', 'Wǒ xiǎng huà huà.'], ['What color do you need?', '你需要什么颜色？', 'Con cần màu gì?', 'Nǐ xūyào shénme yánsè?'],
        [['Blue, please.', '蓝色。', 'Màu xanh dương.', 'Lánsè.'], ['Yellow, please.', '黄色。', 'Màu vàng.', 'Huángsè.']]],
      [['I want to read.', '我想看书。', 'Con muốn đọc sách.', 'Wǒ xiǎng kàn shū.'], ['Which book?', '哪本书？', 'Quyển sách nào?', 'Nǎ běn shū?'],
        [['The book about cats.', '关于猫的书。', 'Sách về mèo.', 'Guānyú māo de shū.'], ['The book about dogs.', '关于狗的书。', 'Sách về chó.', 'Guānyú gǒu de shū.']]],
    ],
  },
];

export function dialogue(area, state, sound) {
  const zh = state.lang === 'zh';
  const text = line => line[zh ? 1 : 0];
  const caption = line => zh
    ? `<span lang="zh-CN">${line[1]}</span><span class="dialogue-pinyin" lang="zh-Latn">${line[3]}</span>`
    : line[0];
  let rec;
  function menu() {
    area.innerHTML = scenes.map((scene,i) => `<button class="scene" data-scene="${i}">
      <img src="/assets/images/${scene.art}.jpg" alt="">${scene.title} ›</button>`).join('');
    area.querySelectorAll('[data-scene]').forEach(btn => btn.onclick = () => {
      const scene = scenes[btn.dataset.scene];
      turn(scene, scene.question, scene.choices.map(branch => branch[0]), []);
    });
  }
  function turn(scene, question, answers, history) {
    area.innerHTML = `<img class="scene-art" src="/assets/images/${scene.art}.jpg" alt="">
      <div class="study-box">
      ${history.map(line => `<p>${caption(line)}</p>`).join('')}
      <button data-question>🔊 ${caption(question)}</button><p>${question[2]}</p>
      ${answers.map((line,i) => `<div class="study-row"><button data-listen="${i}" aria-label="Nghe mẫu">🔊</button>
        <button data-choice="${i}">${caption(line)}${zh ? '' : '<br>'}<small>${line[2]}</small></button></div>`).join('')}
      <p role="status"></p>
      ${answers.length ? '<button data-mic>🎤 Nói một câu ở trên</button>' : '<button data-menu>Chọn cảnh khác</button>'}
      </div>`;
    area.querySelector('[data-question]').onclick = () => sound.speak(text(question));
    area.querySelector('[data-question]').click();
    const status = area.querySelector('[role=status]');
    if (!answers.length) {
      area.querySelector('[data-menu]').onclick = menu;
      return;
    }
    function choose(i) {
      if (!status.isConnected) return;
      rec?.abort();
      awardXp(state, 5, 'talk');
      saveState(state);
      const next = [...history, question, answers[i]];
      if (!history.length) {
        const [,prompt,options] = scene.choices[i];
        turn(scene, prompt, options, next);
      } else if (history.length === 2) {
        turn(scene, ['Great! See you soon!', '太好了！再见！', 'Tuyệt lắm! Hẹn gặp lại!', 'Tài hǎo le! Zàijiàn!'],
          [['Goodbye!', '再见！', 'Tạm biệt!', 'Zàijiàn!'], ['See you tomorrow!', '明天见！', 'Hẹn mai gặp!', 'Míngtiān jiàn!']], next);
      } else {
        turn(scene, ['Well done!', '真棒！', 'Hoàn thành hội thoại · +15 XP', 'Zhēn bàng!'], [], next);
      }
    }
    area.querySelectorAll('[data-choice]').forEach(b => b.onclick = () => choose(Number(b.dataset.choice)));
    area.querySelectorAll('[data-listen]').forEach(b => b.onclick = () => sound.speak(text(answers[b.dataset.listen]), {slow:true}));
    const mic = area.querySelector('[data-mic]');
    mic.onclick = () => {
      const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!Recognition) { status.textContent = 'Bé chạm vào câu để trả lời nhé!'; return; }
      sound.stopSpeech();
      rec = new Recognition();
      rec.lang = zh ? 'zh-CN' : 'en-US';
      mic.disabled = true;
      status.textContent = 'Đang nghe…';
      rec.onresult = event => {
        const heard = event.results[0][0].transcript;
        const idx = answers.findIndex(line => matchesSpeech(heard, text(line)));
        if (idx >= 0) choose(idx);
        else status.textContent = 'Nghe được “' + heard + '”. Bé thử lại nhé!';
      };
      rec.onend = () => {
        mic.disabled = false;
        if (status.textContent === 'Đang nghe…') status.textContent = 'Bé thử nói lại hoặc chọn câu nhé.';
      };
      try {
        rec.start();
      } catch {
        mic.disabled = false;
        status.textContent = 'Bé chạm vào câu để trả lời nhé!';
      }
    };
  }
  menu();
  return () => rec?.abort();
}
