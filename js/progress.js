import { getLangProgress, recordAnswer, todayStr } from './storage.js';
import { getWordsForLang } from './curriculumZh.js';
import { shuffle } from './exercises.js';

const skills = { listen: 'Nghe', read: 'Đọc', speak: 'Nói', game: 'Trò chơi' };

export function matchesSpeech(text, target) {
  const clean = value => value.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
  return Boolean(clean(target)) && clean(text) === clean(target);
}

function level(entry) {
  if (!entry) return 'Đã học';
  if (entry.weak) return 'Cần ôn';
  const practiced = Object.values(entry.skills).filter(s => s.correct > 0).length;
  if (entry.streak >= 5 && practiced >= 2) return 'Thành thạo';
  return entry.streak >= 2 ? 'Đã nhớ' : 'Đang luyện';
}

export function showProgress({ state, area, sound, parents }) {
  const words = getWordsForLang(state.lang);
  const records = state.learning[state.lang];
  const ids = [...new Set([...getLangProgress(state).learnedWordIds, ...Object.keys(records)])]
    .filter(id => words[id]);
  const weak = ids.filter(id => records[id]?.weak)
    .sort((a,b) => records[b].misses - records[a].misses);
  const mastered = ids.filter(id => level(records[id]) === 'Thành thạo');
  let days = 7;
  let filter = parents || !weak.length ? 'all' : 'weak';
  let rec;

  function report() {
    const dates = Array.from({ length: days }, (_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - days + i + 1);
      return todayStr(date);
    });
    const rows = dates.map(date => state.daily[date] || {});
    const sum = key => rows.reduce((total, row) => total + (row[key] || 0), 0);
    const peak = Math.max(1, ...rows.map(row => row.xp || 0));
    const minutes = Math.floor(sum('seconds') / 60);
    const shortDate = date => date.slice(5).split('-').reverse().join('/');
    const active = rows.filter(row => row.xp || row.answers || row.seconds).length;
    const attempts = sum('answers');
    const accuracy = attempts ? Math.round(100 * sum('correct') / attempts) + '%' : '—';
    const time = minutes ? minutes + ' phút' : Math.floor(sum('seconds')) + ' giây';
    const chartTicks = days === 7 ? [0, 2, 4, 6] : [0, 7, 14, 21, 29];
    return `<section class="parent-report">
      <div class="period-picker" role="group" aria-label="Khoảng thời gian">
        ${[7,30].map(n => `<button data-days="${n}" aria-pressed="${n === days}">${n} ngày</button>`).join('')}
      </div>
      <div class="report-dates">${shortDate(dates[0])} – ${shortDate(dates.at(-1))} · Tiếng Anh và tiếng Trung</div>
      <div class="report-metrics">
        <div>Ngày có học<strong>${active}/${days}</strong></div>
        <div>Thời gian ước tính<strong>${time}</strong></div>
        <div>Điểm tích lũy<strong>${sum('xp')} XP</strong></div>
        <div>Luyện từ đúng<strong>${accuracy}</strong>${attempts ? sum('correct') + '/' + attempts + ' lượt' : 'Chưa luyện từ'}</div>
      </div>
      <div class="study-box">
        <b>Điểm theo ngày</b>
        ${sum('xp') ? `<div class="parent-bars" aria-hidden="true">
          ${rows.map((row,i) => `<div title="${shortDate(dates[i])} · ${row.xp || 0} XP">
            <span style="height:${row.xp ? Math.max(4,100*row.xp/peak) : 0}%"></span>
            ${chartTicks.includes(i) ? `<small>${shortDate(dates[i])}</small>` : ''}
          </div>`).join('')}
        </div>` : '<p>Biểu đồ sẽ hiện khi bé nhận điểm XP đầu tiên trong kỳ.</p>'}
        <div class="report-counts">${[['lesson','Bài và lượt ôn'],['talk','Lượt trò chuyện'],['story','Truyện']].map(([key,label]) =>
          `<div><strong>${sum(key)}</strong>${label}</div>`).join('')}</div>
        <details><summary>Xem từng ngày</summary>
          <table><thead><tr><th>Ngày</th><th>XP</th><th>Bài và ôn</th></tr></thead>
          <tbody>${dates.map((date,i) => `<tr><td>${shortDate(date)}</td><td>${rows[i].xp || 0}</td><td>${rows[i].lesson || 0}</td></tr>`).reverse().join('')}</tbody></table>
        </details>
        <details><summary>Cách tính</summary>
          <p>Dữ liệu trên thiết bị này tính từ khi cập nhật. Thời gian học ước tính giữa các thao tác cách nhau tối đa 60 giây. Phần nói tính theo từ máy nghe được.</p>
        </details>
      </div>
      <h3>Tiến độ tiếng ${state.lang === 'zh' ? 'Trung' : 'Anh'}</h3>
      <div class="report-dates">Từ trước đến nay · ${ids.length} từ đã gặp${state.lang === 'zh' ? ` · ${state.traced.filter(ch => /\p{Script=Han}/u.test(ch)).length} chữ Hán đã tập viết` : ''}</div>
    </section>`;
  }

  function render() {
    area.innerHTML = `${parents ? report() : `<h3>Tiếng ${state.lang === 'zh' ? 'Trung' : 'Anh'} · ${ids.length} từ đã gặp</h3>`}
      <p>${weak.length ? 'Ưu tiên luyện ' + skills[records[weak[0]].weak].toLowerCase() + ' với từ ' + words[weak[0]].en : 'Học thêm từ mới hoặc ôn lại từ đã gặp nhé!'}</p>
      <div class="study-row">
        <button data-filter="all">Tất cả</button>
        <button data-filter="weak">Sổ lỗi · ${weak.length}</button>
        <button data-filter="master">Thành thạo · ${mastered.length}</button>
      </div>
      <p><small>Đúng 2 lần ở kỹ năng từng sai để ra khỏi sổ lỗi. Đúng liên tiếp 5 lần với ít nhất 2 kỹ năng để thành thạo.</small></p>
      <div class="word-log"></div>`;
    area.querySelectorAll('[data-days]').forEach(btn => btn.onclick = () => {
      days = Number(btn.dataset.days);
      render();
    });
    area.querySelectorAll('[data-filter]').forEach(btn => btn.onclick = () => {
      filter = btn.dataset.filter;
      list();
    });
    list();
  }

  function list() {
    const selection = filter === 'weak' ? weak : filter === 'master' ? mastered : ids;
    area.querySelectorAll('[data-filter]').forEach(b => b.setAttribute('aria-pressed', b.dataset.filter === filter));
    const log = area.querySelector('.word-log');
    log.innerHTML = selection.map(id => {
      const word = words[id];
      const item = records[id];
      const stats = Object.entries(item?.skills || {}).map(([key,s]) => skills[key] + ' ' + s.correct + '/' + s.tries);
      return `<div class="study-box">
        <button data-hear="${id}">🔊 ${word.en} · ${word.vi}</button>
        <p>${level(item)} · ${word.ipa || ''}</p>
        <small>${stats.join(' · ')} ${item ? ' · ' + item.last : ''}</small>
        ${item?.weak ? `<p>Sai ${item.misses} lần · Luyện ${skills[item.weak].toLowerCase()} ${item.skills[item.weak].recovered}/2</p>
        <button data-fix="${id}">Luyện lại</button>` : ''}
      </div>`;
    }).join('') || '<p>Chưa có từ trong mục này.</p>';
    log.querySelectorAll('[data-hear]').forEach(b => b.onclick = () => sound.speak(words[b.dataset.hear].en));
    log.querySelectorAll('[data-fix]').forEach(b => b.onclick = () => practice(b.dataset.fix));
  }

  function practice(id) {
    const word = words[id];
    const skill = records[id].weak;
    area.scrollTop = 0;
    const options = shuffle([id, ...shuffle(Object.keys(words).filter(other => other !== id && words[other].vi !== word.vi)).slice(0,3)]);
    area.innerHTML = `<div class="study-box"><h3>${skill === 'speak' ? 'Đọc theo mẫu' : 'Chọn nghĩa đúng'}</h3>
      <button data-play>🔊 ${skill === 'listen' ? 'Nghe từ' : word.en}</button>
      <div class="fix-options">${skill === 'speak' ? '<button data-mic>🎤 Nói thử</button>' :
        options.map(key => `<button data-answer="${key}">${words[key].vi}</button>`).join('')}</div>
      <p role="status"></p><button data-return>Về sổ từ</button></div>`;
    const status = area.querySelector('[role=status]');
    const back = () => showProgress({state, area, sound, parents});
    area.querySelector('[data-return]').onclick = () => { rec?.abort(); back(); };
    area.querySelector('[data-play]').onclick = () => sound.speak(word.en);
    area.querySelector('[data-play]').click();
    function check(ok) {
      if (!status.isConnected) return;
      recordAnswer(state, id, skill, ok);
      status.textContent = (ok ? 'Đúng rồi! ' : 'Thử lại nhé! ') + word.en + ' · ' + word.vi;
      area.querySelector('.fix-options').innerHTML = '<button>Tiếp tục</button>';
      area.querySelector('.fix-options button').onclick = records[id].weak ? () => practice(id) : back;
    }
    area.querySelectorAll('[data-answer]').forEach(b => b.onclick = () => check(b.dataset.answer === id));
    const mic = area.querySelector('[data-mic]');
    if (mic) mic.onclick = () => {
      const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!Recognition) { status.textContent = 'Trình duyệt chưa hỗ trợ nhận diện giọng nói.'; return; }
      sound.stopSpeech();
      rec = new Recognition();
      rec.lang = state.lang === 'zh' ? 'zh-CN' : 'en-US';
      mic.disabled = true;
      status.textContent = 'Đang nghe…';
      rec.onresult = e => check(matchesSpeech(e.results[0][0].transcript, word.en));
      rec.onend = () => {
        mic.disabled = false;
        if (mic.isConnected) status.textContent = 'Bé bấm để thử lại nhé.';
      };
      try {
        rec.start();
      } catch {
        mic.disabled = false;
        status.textContent = 'Chưa mở được micro. Bé thử lại nhé!';
      }
    };
  }
  render();
  return () => rec?.abort();
}
