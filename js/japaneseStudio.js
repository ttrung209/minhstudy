import { kana, conversations, stories } from './japanese.js';
import { awardXp, saveState, getLangProgress } from './storage.js';

export function japaneseStudio(area, state, sound, mode) {
  const progress = getLangProgress(state);
  let rec;
  function stop() {
    if (rec) {
      rec.onresult = rec.onend = rec.onerror = null;
      rec.abort();
      rec = null;
    }
    sound.stopSpeech();
  }
  const line = ([ja, romaji, vi]) => `<button class="ja-line" data-ja="${ja}">
    <strong lang="ja">🔊 ${ja}</strong><span>${romaji}</span>${vi}</button>`;
  function draw(html) {
    stop();
    area.innerHTML = html;
    area.scrollTop = 0;
    area.querySelectorAll('[data-ja]').forEach(btn => btn.onclick = () => {
      sound.speak(btn.dataset.ja, { lang:'ja' });
      if (mode === 'kana') {
        if (!progress.phonicsMastered.includes(btn.dataset.ja)) {
          progress.phonicsMastered.push(btn.dataset.ja);
          saveState(state);
        }
        btn.classList.add('ja-known');
        area.querySelector('output').textContent = progress.phonicsMastered.length;
      }
    });
  }
  function lesson(i) {
    const [title, ...data] = conversations[i];
    const answer = data.slice(3);
    draw(`<h2>${title}</h2><p>Nghe bạn hỏi</p>${line(data)}
      <p>Bé đáp lại</p>${line(answer)}
      <button class="btn-3d btn-green btn-block" data-mic>🎙️ Bé nói thử</button>
      <p role="status" aria-live="polite"></p>
      <button data-next>Bài tiếp theo →</button> <button data-list>Chọn bài</button>`);
    area.querySelector('[data-list]').onclick = menu;
    area.querySelector('[data-next]').onclick = () => lesson((i+1)%conversations.length);
    const mic = area.querySelector('[data-mic]');
    const status = area.querySelector('[role=status]');
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    let credited = false;
    const complete = () => {
      status.textContent = '🌟 Bé làm tốt lắm!';
      if (!credited) {
        awardXp(state, 3, 'talk');
        state.talkTurnsCount++;
        saveState(state);
        credited = true;
        sound.playCorrect();
      }
    };
    const manual = () => {
      status.textContent = 'Bé nghe mẫu, tự đọc rồi bấm xác nhận nhé.';
      mic.disabled = false;
      mic.textContent = '✓ Bé đã đọc';
      mic.onclick = complete;
    };
    if (!Recognition) return manual();
    mic.onclick = () => {
      stop();
      sound.setSession('auto');
      mic.disabled = true;
      status.textContent = 'Đang nghe…';
      try {
        rec = new Recognition();
        rec.lang = 'ja-JP';
        rec.maxAlternatives = 4;
        rec.onresult = event => {
          const norm = text => text.normalize('NFKC').replace(/[^\p{L}\p{N}]/gu,'');
          const aliases = ['お早うございます','はい元気です','リンゴが好きです','うん大好き','赤です','パンを下さい','有難う','お帰り','良いよ','お休みなさい'];
          const expected = [answer[0],aliases[i]].map(norm);
          if (Array.from(event.results[0]).some(a => expected.includes(norm(a.transcript)))) complete();
          else status.textContent = 'Bé nghe lại câu mẫu và thử lần nữa nhé!';
        };
        rec.onerror = manual;
        rec.onend = () => { mic.disabled = false; rec = null; };
        rec.start();
      } catch { manual(); }
    };
  }
  function story(i, page) {
    const book = stories[i];
    const last = page === book.length-1;
    draw(`<h2>${book[0]}</h2><p>Trang ${page}/${book.length-1}</p>
      ${line(book[page])}<button data-prev>${page===1?'Chọn truyện':'← Trang trước'}</button>
      <button data-next>${last?'Đọc xong ⭐':'Trang tiếp →'}</button>`);
    area.querySelector('[data-prev]').onclick = () => page===1 ? menu() : story(i,page-1);
    area.querySelector('[data-next]').onclick = () => {
      if (!last) return story(i,page+1);
      if (!progress.readStoryIds.includes(i)) progress.readStoryIds.push(i);
      state.storiesReadCount++;
      awardXp(state, 5, 'story');
      saveState(state);
      menu();
    };
  }
  function menu() {
    const reading = mode === 'stories';
    const list = reading ? stories : conversations;
    draw(`<h2>${reading?'Truyện Nhật – Việt':'Tập nói tiếng Nhật'}</h2>
      <p>Chạm vào câu tiếng Nhật để nghe cách đọc.</p>
      <div class="ja-menu">${list.map(([title],i)=>`<button>${title} ${reading && progress.readStoryIds.includes(i)?'✓':''}</button>`).join('')}</div>`);
    area.querySelectorAll('.ja-menu button').forEach((btn,i) => btn.onclick = () => reading ? story(i,1) : lesson(i));
  }
  if (mode === 'kana') {
    draw(`<h2>Hiragana · <output>${progress.phonicsMastered.length}</output>/46</h2>
      <p>Chạm từng chữ để nghe và đọc theo.</p>
      ${kana.map(row => {
        const [chars,...sounds] = row.split(' ');
        return '<div class="ja-row">'+[...chars].map((char,i)=>`<button data-ja="${char}" class="${progress.phonicsMastered.includes(char)?'ja-known':''}"><strong lang="ja">${char}</strong>${sounds[i]}</button>`).join('')+'</div>';
      }).join('')}`);
  } else menu();
  return stop;
}
