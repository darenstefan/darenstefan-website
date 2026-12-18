/* Darenstefan — shared page behaviour. Safe to run again after each in-site navigation. */
(()=>{
  'use strict';
  const year=document.getElementById('nt-year'); if(year) year.textContent=new Date().getFullYear();

  // Mobile menu
  const btn=document.querySelector('.nt-menu'), nav=document.getElementById('nt-nav');
  if(btn&&nav&&!btn.dataset.ready){
    btn.dataset.ready='1';
    btn.addEventListener('click',()=>{const open=nav.classList.toggle('open');btn.setAttribute('aria-expanded',String(open))});
    nav.addEventListener('click',e=>{if(e.target.closest('a')){nav.classList.remove('open');btn.setAttribute('aria-expanded','false')}});
  }

  // Play buttons: <button class="nt-play" data-audio="id" data-title="Song">.
  // continuous-player.js moves playback into its own #ds-global-audio, so follow that when it is playing this file.
  const shared=file=>{const g=document.getElementById('ds-global-audio');return g&&g.src&&decodeURI(g.src).includes(decodeURI(file))?g:null};
  const playing=a=>{const g=shared(a.getAttribute('src'));return g?!g.paused:!a.paused};
  const syncAll=()=>document.querySelectorAll('.nt-play[data-audio]').forEach(b=>{
    const a=document.getElementById(b.dataset.audio), label=b.querySelector('.nt-play-label');
    if(a&&label) label.textContent=(playing(a)?'Pause ':'Play ')+(b.dataset.title||'');
  });
  document.querySelectorAll('.nt-play[data-audio]').forEach(b=>{
    if(b.dataset.ready) return; b.dataset.ready='1';
    b.addEventListener('click',()=>{
      const a=document.getElementById(b.dataset.audio); if(!a) return;
      const g=shared(a.getAttribute('src'));
      if(playing(a)) (g||a).pause(); else (g||a).play().catch(()=>{});
      setTimeout(syncAll,300);
    });
  });
  if(!window.__ntAudioSync){
    window.__ntAudioSync=true;
    ['play','pause','ended'].forEach(ev=>document.addEventListener(ev,syncAll,true));
  }
  syncAll();
})();
