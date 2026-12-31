export function japaneseKaraoke(area, state, sound, saveState) {
  const lines = [
    ['ほしよ、やさしく、そばにいて。','Hoshi yo, yasashiku, soba ni ite.','Sao ơi, dịu dàng ở bên nhé.'],
    ['ねむる、こねこを、てらしてね。','Nemuru, koneko o, terashite ne.','Hãy soi sáng mèo con đang ngủ.'],
    ['そらで、おはなに、なるのかな。','Sora de, ohana ni, naru no kana.','Trên trời, sao hóa thành hoa chăng?'],
    ['あした、えがおで、またあおう。','Ashita, egao de, mata aō.','Ngày mai lại gặp nhau với nụ cười nhé.'],
  ];
  const verses = [0,1,2,3,0,1].map(i=>lines[i]);
  let source, frame, run=0;
  function stop() {
    run++;
    if (source) { source.onended=null; try { source.stop(); } catch {} source=null; }
    cancelAnimationFrame(frame);
    area.querySelector('[data-play]').disabled=false;
    area.querySelectorAll('[data-line]').forEach(el=>el.classList.remove('active'));
  }
  area.innerHTML = `<h2>⭐ Ngôi sao dịu dàng</h2>
    <p>Giai điệu Twinkle · Lời Nhật mới · Giọng hát tổng hợp</p>
    <button class="btn-3d btn-green btn-block" data-play>▶ Hát cả bài</button>
    <button data-stop>⏹ Dừng</button><p role="status"></p>
    <div class="karaoke-lyrics">${verses.map(([ja,ro,vi],i)=>`
      <button class="karaoke-line ja-line" data-line="${i}">
      <strong lang="ja">${ja}</strong><span lang="ja-Latn">${ro}</span>${vi}</button>`).join('')}</div>`;
  const status=area.querySelector('[role=status]');
  async function play(index=0) {
    stop();
    sound.stopSpeech();
    sound.unlockAudio();
    const ticket=run;
    area.querySelector('[data-play]').disabled=true;
    status.textContent='Đang tải bài hát…';
    const buffer=await sound._loadAudioBuffer('/assets/audio/karaoke/ja/star-v97.wav',{timeoutMs:14000,silent:true});
    if(ticket!==run)return;
    const ctx=await sound.resumeAudio();
    if(ticket!==run)return;
    if(!buffer||!ctx){stop();status.textContent='Chưa phát được bài hát. Bé chạm nghe lại nhé!';return;}
    const step=buffer.duration/6;
    const offset=index*step;
    source=ctx.createBufferSource();
    source.buffer=buffer;
    source.connect(ctx.destination);
    const origin=ctx.currentTime;
    source.start(origin,offset);
    status.textContent='🎤 Bé hát theo dòng đang sáng nhé!';
    source.onended=()=>{
      if(ticket!==run)return;
      stop();
      status.textContent='🌟 Bé hát xong rồi!';
      const progress=state.progressJa ??= {completedLessons:{},learnedWordIds:[],openedChests:[],readStoryIds:[],sungSongIds:[],phonicsMastered:[]};
      if(!progress.sungSongIds.includes('ja_star')) {
        progress.sungSongIds.push('ja_star');
        state.xp+=15;state.todayXp+=15;
        saveState(state);
      }
    };
    const draw=()=>{
      if(ticket!==run)return;
      const line=Math.min(5,Math.floor((ctx.currentTime-origin+offset)/step));
      area.querySelectorAll('[data-line]').forEach((el,i)=>el.classList.toggle('active',i===line));
      frame=requestAnimationFrame(draw);
    };
    draw();
  }
  area.querySelector('[data-play]').onclick=()=>play();
  area.querySelector('[data-stop]').onclick=()=>{stop();status.textContent='';};
  area.querySelectorAll('[data-line]').forEach(btn=>btn.onclick=()=>play(Number(btn.dataset.line)));
  return stop;
}

