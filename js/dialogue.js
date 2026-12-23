import { awardXp, saveState } from './storage.js';
import { matchesSpeech } from './exercises.js';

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
  {
    title: 'Chào bạn mới', art: 'unit-greetings',
    question: ['Hello! What is your name?', '你好！你叫什么名字？', 'Xin chào! Con tên gì?', 'Nǐ hǎo! Nǐ jiào shénme míngzi?'],
    choices: [
      [['My name is An.', '我叫安。', 'Con tên An.', 'Wǒ jiào Ān.'], ['How are you, An?', '安，你好吗？', 'An có khỏe không?', 'Ān, nǐ hǎo ma?'],
        [['I am fine.', '我很好。', 'Con khỏe.', 'Wǒ hěn hǎo.'], ['I am happy.', '我很开心。', 'Con rất vui.', 'Wǒ hěn kāixīn.']]],
      [['My name is Mai.', '我叫梅。', 'Con tên Mai.', 'Wǒ jiào Méi.'], ['Nice to meet you! Shall we play?', '很高兴认识你！我们一起玩吗？', 'Rất vui được gặp con! Mình chơi cùng nhau nhé?', 'Hěn gāoxìng rènshi nǐ! Wǒmen yìqǐ wán ma?'],
        [['Yes, let us play!', '好，一起玩吧！', 'Vâng, chơi cùng nhau nhé!', 'Hǎo, yìqǐ wán ba!'], ['Let us play later.', '我们等一会儿再玩吧。', 'Lát nữa mình chơi nhé.', 'Wǒmen děng yíhuìr zài wán ba.']]],
    ],
  },
  {
    title: 'Chơi ở công viên', art: 'unit-toys',
    question: ['What shall we play?', '我们玩什么？', 'Mình chơi gì nào?', 'Wǒmen wán shénme?'],
    choices: [
      [['Let us play with a ball.', '我们玩球吧。', 'Mình chơi bóng nhé.', 'Wǒmen wán qiú ba.'], ['Where is the ball?', '球在哪里？', 'Quả bóng ở đâu?', 'Qiú zài nǎlǐ?'],
        [['Next to the tree.', '在树旁边。', 'Bên cạnh cái cây.', 'Zài shù pángbiān.'], ['In the bag.', '在包里。', 'Trong túi.', 'Zài bāo lǐ.']]],
      [['Let us fly a kite.', '我们放风筝吧。', 'Mình thả diều nhé.', 'Wǒmen fàng fēngzheng ba.'], ['What color is your kite?', '你的风筝是什么颜色的？', 'Diều của con màu gì?', 'Nǐ de fēngzheng shì shénme yánsè de?'],
        [['It is red.', '是红色的。', 'Màu đỏ.', 'Shì hóngsè de.'], ['It is blue.', '是蓝色的。', 'Màu xanh dương.', 'Shì lánsè de.']]],
    ],
  },
  {
    title: 'Chọn áo đi chơi', art: 'unit-clothes',
    question: ['What will you wear today?', '你今天穿什么？', 'Hôm nay con mặc gì?', 'Nǐ jīntiān chuān shénme?'],
    choices: [
      [['A T-shirt.', '我穿T恤。', 'Con mặc áo thun.', 'Wǒ chuān T-xù.'], ['Which T-shirt do you like?', '你喜欢哪件T恤？', 'Con thích áo thun nào?', 'Nǐ xǐhuan nǎ jiàn T-xù?'],
        [['The white one.', '白色的。', 'Áo màu trắng.', 'Báisè de.'], ['The green one.', '绿色的。', 'Áo màu xanh lá.', 'Lǜsè de.']]],
      [['A coat.', '我穿外套。', 'Con mặc áo khoác.', 'Wǒ chuān wàitào.'], ['Is it cold outside?', '外面冷吗？', 'Bên ngoài lạnh không?', 'Wàimiàn lěng ma?'],
        [['Yes, it is cold.', '外面很冷。', 'Bên ngoài lạnh lắm.', 'Wàimiàn hěn lěng.'], ['It is a little cold.', '有一点儿冷。', 'Hơi lạnh một chút.', 'Yǒu yìdiǎnr lěng.']]],
    ],
  },
  {
    title: 'Gọi món ăn sáng', art: 'unit-food',
    question: ['What would you like to eat?', '你想吃什么？', 'Con muốn ăn gì?', 'Nǐ xiǎng chī shénme?'],
    choices: [
      [['I want bread.', '我想吃面包。', 'Con muốn ăn bánh mì.', 'Wǒ xiǎng chī miànbāo.'], ['What would you like to drink?', '你想喝什么？', 'Con muốn uống gì?', 'Nǐ xiǎng hē shénme?'],
        [['Milk, please.', '我想喝牛奶。', 'Con muốn uống sữa.', 'Wǒ xiǎng hē niúnǎi.'], ['Water, please.', '我想喝水。', 'Con muốn uống nước.', 'Wǒ xiǎng hē shuǐ.']]],
      [['I want eggs.', '我想吃鸡蛋。', 'Con muốn ăn trứng.', 'Wǒ xiǎng chī jīdàn.'], ['How many eggs?', '你要几个鸡蛋？', 'Con muốn mấy quả trứng?', 'Nǐ yào jǐ ge jīdàn?'],
        [['One egg, please.', '一个，谢谢。', 'Một quả ạ, cảm ơn.', 'Yí ge, xièxie.'], ['Two eggs, please.', '两个，谢谢。', 'Hai quả ạ, cảm ơn.', 'Liǎng ge, xièxie.']]],
    ],
  },
  {
    title: 'Đi bằng xe gì?', art: 'unit-vehicles',
    question: ['How do you go to school?', '你怎么去学校？', 'Con đến trường bằng cách nào?', 'Nǐ zěnme qù xuéxiào?'],
    choices: [
      [['I take the bus.', '我坐公交车。', 'Con đi xe buýt.', 'Wǒ zuò gōngjiāochē.'], ['Who goes with you?', '谁和你一起去？', 'Ai đi cùng con?', 'Shéi hé nǐ yìqǐ qù?'],
        [['I go with Mom.', '我和妈妈一起去。', 'Con đi cùng mẹ.', 'Wǒ hé māma yìqǐ qù.'], ['I go with Dad.', '我和爸爸一起去。', 'Con đi cùng bố.', 'Wǒ hé bàba yìqǐ qù.']]],
      [['I walk to school.', '我走路去学校。', 'Con đi bộ đến trường.', 'Wǒ zǒulù qù xuéxiào.'], ['Is school far away?', '学校远吗？', 'Trường có xa không?', 'Xuéxiào yuǎn ma?'],
        [['It is very close.', '学校很近。', 'Trường rất gần.', 'Xuéxiào hěn jìn.'], ['It is a little far.', '有一点儿远。', 'Hơi xa một chút.', 'Yǒu yìdiǎnr yuǎn.']]],
    ],
  },
  {
    title: 'Trời hôm nay thế nào?', art: 'unit-weather',
    question: ['How is the weather today?', '今天天气怎么样？', 'Thời tiết hôm nay thế nào?', 'Jīntiān tiānqì zěnmeyàng?'],
    choices: [
      [['It is raining.', '下雨了。', 'Trời mưa rồi.', 'Xiàyǔ le.'], ['What will you take?', '你要带什么？', 'Con sẽ mang theo gì?', 'Nǐ yào dài shénme?'],
        [['I will take an umbrella.', '我要带雨伞。', 'Con sẽ mang ô.', 'Wǒ yào dài yǔsǎn.'], ['I will take a raincoat.', '我要带雨衣。', 'Con sẽ mang áo mưa.', 'Wǒ yào dài yǔyī.']]],
      [['It is sunny.', '今天是晴天。', 'Hôm nay trời nắng.', 'Jīntiān shì qíngtiān.'], ['Where shall we go?', '我们去哪里？', 'Mình đi đâu nào?', 'Wǒmen qù nǎlǐ?'],
        [['Let us go to the park.', '我们去公园吧。', 'Mình đi công viên nhé.', 'Wǒmen qù gōngyuán ba.'], ['Let us go to the beach.', '我们去海边吧。', 'Mình đi biển nhé.', 'Wǒmen qù hǎibiān ba.']]],
    ],
  },
  {
    title: 'Ở nhà cùng gia đình', art: 'unit-family',
    question: ['Who are you playing with?', '你在和谁玩儿？', 'Con đang chơi với ai?', 'Nǐ zài hé shéi wánr?'],
    choices: [
      [['I am playing with my older sister.', '我在和姐姐玩儿。', 'Con đang chơi với chị.', 'Wǒ zài hé jiějie wánr.'], ['What are you doing together?', '你们在做什么？', 'Hai chị em đang làm gì?', 'Nǐmen zài zuò shénme?'],
        [['We are singing.', '我们在唱歌。', 'Hai chị em đang hát.', 'Wǒmen zài chànggē.'], ['We are drawing.', '我们在画画。', 'Hai chị em đang vẽ.', 'Wǒmen zài huà huà.']]],
      [['I am playing with Grandpa.', '我在和爷爷玩儿。', 'Con đang chơi với ông.', 'Wǒ zài hé yéye wánr.'], ['Where are you playing?', '你们在哪里玩儿？', 'Hai ông cháu chơi ở đâu?', 'Nǐmen zài nǎlǐ wánr?'],
        [['In the living room.', '在客厅里。', 'Trong phòng khách.', 'Zài kètīng lǐ.'], ['In the garden.', '在花园里。', 'Trong vườn.', 'Zài huāyuán lǐ.']]],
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
        sound.setSession('auto');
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
