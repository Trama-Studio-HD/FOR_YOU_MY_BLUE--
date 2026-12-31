(() => {
  'use strict';
  const data = window.SURPRISE;
  const $ = (id) => document.getElementById(id);
  // Cada visita empieza desde cero; el progreso solo vive mientras esta pestaña está abierta.
  const fresh = () => ({ welcomeDone:false, boxes:{1:{riddles:0,videoDone:false},2:{riddles:0,videoDone:false}} });
  const state = fresh();
  const save = () => {}; // No persistir respuestas ni desbloqueos entre visitas.
  const show = (id) => { document.querySelectorAll('.screen').forEach(s=>s.classList.toggle('active',s.id===id)); window.scrollTo({top:0,behavior:'instant'}); };
  const normalize = (s) => s.toLocaleLowerCase('es').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[¿?¡!.,]/g,'').trim().replace(/\s+/g,' ');
  const audio = $('music'); let currentTrack = ''; let musicWanted = false;
  const updateMusicButton = (label) => {
    $('musicToggle').textContent = label;
    $('musicToggle').setAttribute('aria-pressed', String(!audio.paused));
  };
  audio.loop = true;
  audio.addEventListener('ended', async () => {
    if (!musicWanted) return;
    try { audio.currentTime = 0; await audio.play(); updateMusicButton('♫ Sonando'); }
    catch { musicWanted = false; updateMusicButton('♫ Presionar'); }
  });
  async function setTrack(src, autoplay=false) {
    if (!src) return;
    if (currentTrack !== src) { audio.pause(); audio.src = src; currentTrack = src; }
    if (autoplay || musicWanted) {
      try { await audio.play(); musicWanted = true; updateMusicButton('♫ Sonando'); }
      catch { musicWanted = false; updateMusicButton('♫ Presionar'); }
    }
  }
  $('musicToggle').addEventListener('click', async () => {
    if (!audio.paused) { audio.pause(); musicWanted=false; updateMusicButton('♫ Pausado'); }
    else { musicWanted=true; await setTrack(currentTrack || data.ambientSong, true); }
  });
  function startAmbient(){ setTrack(data.ambientSong, musicWanted); }

  let welcomeIndex = 0;
  function renderWelcome(){
    const item=data.welcomeQuestions[welcomeIndex];
    $('questionText').textContent=item.q; $('welcomeCount').textContent=`Pregunta ${welcomeIndex+1} de ${data.welcomeQuestions.length}`;
    $('welcomeProgress').style.width=`${welcomeIndex/data.welcomeQuestions.length*100}%`;
    $('answerInput').value=''; $('answerFeedback').textContent=''; $('answerInput').focus({preventScroll:true});
  }
  if (state.welcomeDone) { show('menu'); startAmbient(); }
  else { show('welcome'); renderWelcome(); }
  $('answerForm').addEventListener('submit', e=>{
    e.preventDefault(); const answer=normalize($('answerInput').value);
    const accepted=data.welcomeQuestions[welcomeIndex].a.some(a=>normalize(a)===answer);
    if (!accepted) { $('answerFeedback').textContent='Mmm... esa no es. Inténtalo otra vez 💙'; $('answerInput').select(); return; }
    welcomeIndex++;
    if (welcomeIndex===data.welcomeQuestions.length) { state.welcomeDone=true; save(); show('menu'); startAmbient(); renderMenu(); }
    else renderWelcome();
  });

  function renderMenu(){
    for (const id of ['1','2']) {
      const b=state.boxes[id]; const done=b.videoDone;
      $(`box${id}Status`).textContent=done?'Carta y video completados ✓':b.riddles>=5?'Carta disponible':'Cinco acertijos';
    }
    $('finalEntry').classList.toggle('hidden', !(state.boxes['1'].videoDone && state.boxes['2'].videoDone));
  }
  let activeBox='1';
  document.querySelectorAll('.gift-card').forEach(btn=>btn.addEventListener('click',()=>{
    activeBox=btn.dataset.box;
    const completed=state.boxes[activeBox].riddles;
    if (completed>=5) { openLetter(activeBox); return; }
    renderRiddle(); show('riddle');
  }));
  function renderRiddle(){
    const index=state.boxes[activeBox].riddles; const item=data.riddles[activeBox][index];
    $('riddleBoxLabel').textContent=activeBox==='1'?'PRIMERA CAJA':'SEGUNDA CAJA';
    $('riddleCount').textContent=`Acertijo ${index+1} de 5`;
    $('riddleProgress').style.width=`${index/5*100}%`;
    $('riddleQuestion').textContent=item.q; $('riddleFeedback').textContent='';
    $('riddleOptions').replaceChildren();
    item.o.forEach((option,i)=>{const b=document.createElement('button');b.type='button';b.className='option';b.textContent=`${String.fromCharCode(65+i)}) ${option}`;b.addEventListener('click',()=>{
      if(i!==item.a){$('riddleFeedback').textContent='Esa no era 😏. Prueba otra vez.';return;}
      state.boxes[activeBox].riddles++; save();
      if(state.boxes[activeBox].riddles===5) openLetter(activeBox); else renderRiddle();
    });$('riddleOptions').append(b);});
  }
  $('leaveRiddle').addEventListener('click',()=>{show('menu');renderMenu();});

  function renderHeartRain(){
    const layer=$('heartRain'); if(!layer) return;
    if (layer.childElementCount) return; // La lluvia continúa durante toda la visita a la carta final.
    const colors=['#ff6f98','#e84d78','#c83d68','#f2a6bf','#ffb7cb'];
    for(let i=0;i<28;i++){
      const heart=document.createElement('span'); heart.textContent='♡';
      heart.style.left=`${Math.random()*100}%`; heart.style.color=colors[i%colors.length];
      heart.style.setProperty('--size',`${18+Math.random()*24}px`);
      heart.style.setProperty('--duration',`${10+Math.random()*10}s`);
      heart.style.setProperty('--delay',`${-Math.random()*18}s`);
      heart.style.setProperty('--drift',`${(Math.random()-.5)*120}px`);
      heart.style.opacity=`${.35+Math.random()*.45}`; layer.append(heart);
    }
  }
  function launchConfetti(){
    const layer=$('confettiLayer'); if(!layer) return; layer.replaceChildren();
    const colors=['#f6c85f','#ff719a','#83c9ff','#c6a0ff','#7ee0bd','#fff0a6'];
    for(let i=0;i<72;i++){const piece=document.createElement('i');piece.className='confetti-piece';piece.style.left=`${Math.random()*100}%`;piece.style.background=colors[i%colors.length];piece.style.setProperty('--drift',`${(Math.random()-.5)*180}px`);piece.style.animationDelay=`${Math.random()*.65}s`;piece.style.animationDuration=`${2.1+Math.random()*1.4}s`;layer.append(piece);}
    setTimeout(()=>layer.replaceChildren(),4500);
  }
  function openLetter(id){
    const letter=data.letters[id]; $('letterEyebrow').textContent=letter.eyebrow; $('letterTitle').textContent=letter.title; $('letterBody').textContent=letter.body;
    const video=$('letterVideo'); video.pause(); video.removeAttribute('src'); video.load(); video.classList.add('hidden'); $('playVideo').classList.remove('hidden'); $('backToMenu').classList.add('hidden'); $('videoMessage').textContent='';
    $('playVideo').onclick=async()=>{
      audio.pause(); musicWanted=false; updateMusicButton('♫ Pausado');
      launchConfetti(); video.src=letter.video; video.classList.remove('hidden'); $('playVideo').classList.add('hidden');
      try { await video.play(); } catch { $('videoMessage').textContent='Toca reproducir en el reproductor para iniciar el video.'; }
    };
    video.onended=()=>{state.boxes[id].videoDone=true;save();$('videoMessage').textContent='Video terminado. Ya puedes volver al menú. 💙';$('backToMenu').classList.remove('hidden');renderMenu();};
    video.onerror=()=>{$('videoMessage').textContent='No se pudo cargar el video. Comprueba que el archivo esté en assets/videos con el nombre indicado.';$('playVideo').classList.remove('hidden');$('letterVideo').classList.add('hidden');$('backToMenu').classList.remove('hidden');};
    show('letter'); setTrack(letter.song, musicWanted);
  }
  $('backToMenu').addEventListener('click',()=>{ $('letterVideo').pause(); show('menu'); startAmbient(); renderMenu(); });
  $('finalEntry').addEventListener('click',()=>{
    if (!(state.boxes['1'].videoDone&&state.boxes['2'].videoDone)) return;
    $('finalTitle').textContent=data.finalLetter.title; $('finalBody').textContent=data.finalLetter.body; $('poemTitle').textContent=data.poem.title; $('poemBody').textContent=data.poem.body;
    renderHeartRain(); show('final'); setTrack(data.finalLetter.song,musicWanted);
  });
  $('finalBack').addEventListener('click',()=>{show('menu');startAmbient();renderMenu();});
  renderMenu();
})();
