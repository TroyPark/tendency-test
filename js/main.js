/* ============================================================
   BehaviorLens™  |  main.js  — Controller
============================================================ */
(function(){
  'use strict';
  const E = BL.Engine;

  /* ── state ── */
  let stepIdx = 0;
  let pickCount = 0;
  let timerID = null, timerSec = 0;
  let hintsLeft = 2;
  let radarChart = null;
  let landingChart = null;

  /* ── DOM shortcuts ── */
  const $ = id => document.getElementById(id);
  const screens = ['screenLanding','screenGame','screenLoading','screenResult'];

  function show(id){
    screens.forEach(s => {
      const el = $(s);
      if(!el) return;
      el.classList.toggle('hidden', s !== id);
    });
  }

  /* ══════════════════════════════════════════════
     INIT
  ══════════════════════════════════════════════ */
  function init(){
    $('headerStartBtn')?.addEventListener('click', startDemo);
    $('landingStartBtn')?.addEventListener('click', startDemo);
    $('retryBtn')?.addEventListener('click', () => { show('screenLanding'); });
    $('copyBtn')?.addEventListener('click', copyReport);
    $('hintFab')?.addEventListener('click', onHint);
    $('hintX')?.addEventListener('click', () => $('hintOverlay')?.classList.add('hidden'));

    initLandingChart();
    initDashboardTilt();
  }

  /* ══════════════════════════════════════════════
     LANDING CHART & TILT
  ══════════════════════════════════════════════ */
  function initLandingChart(){
    const ctx = $('landingRadar');
    if(!ctx) return;
    landingChart = new Chart(ctx, {
      type: 'radar',
      data: {
        labels: ['시각','체험','독립','직관','전체','활동','계획'],
        datasets:[{ data:[78,55,65,82,60,70,45],
          backgroundColor:'rgba(37,99,235,.12)', borderColor:'#2563eb',
          borderWidth:1.5, pointBackgroundColor:'#7c3aed', pointRadius:3 }]
      },
      options:{ scales:{ r:{ min:0, max:100, ticks:{display:false}, grid:{color:'rgba(13,27,62,.08)'}, pointLabels:{font:{size:10},color:'#9ca3af'} }}, plugins:{legend:{display:false}}, animation:{duration:1800} }
    });
  }

  function initDashboardTilt(){
    const mock = $('mockDashboard');
    const wrap = document.querySelector('.landing-right');
    if(!mock || !wrap) return;
    wrap.addEventListener('mousemove', e=>{
      const r = wrap.getBoundingClientRect();
      const cx = (e.clientX-r.left)/r.width - 0.5;
      const cy = (e.clientY-r.top)/r.height - 0.5;
      mock.style.transform = `perspective(900px) rotateY(${cx*14}deg) rotateX(${cy*-9}deg)`;
    });
    wrap.addEventListener('mouseleave', ()=> mock.style.transform='perspective(900px) rotateY(-8deg) rotateX(3deg)');
  }

  /* ══════════════════════════════════════════════
     DEMO START
  ══════════════════════════════════════════════ */
  function startDemo(){
    E.reset();
    stepIdx = 0;
    hintsLeft = 2;
    timerSec = 0;
    $('hintLeft').textContent = hintsLeft;
    show('screenGame');
    startTimer();
    loadStep(0);
  }

  /* ══════════════════════════════════════════════
     TIMER
  ══════════════════════════════════════════════ */
  function startTimer(){
    clearInterval(timerID);
    timerSec = 0;
    timerID = setInterval(()=>{
      timerSec++;
      const m = String(Math.floor(timerSec/60)).padStart(2,'0');
      const s = String(timerSec%60).padStart(2,'0');
      const el = $('timerVal');
      if(el) el.textContent = m+':'+s;
    }, 1000);
  }

  function stopTimer(){ clearInterval(timerID); }

  /* ══════════════════════════════════════════════
     LOAD STEP
  ══════════════════════════════════════════════ */
  function loadStep(idx){
    stepIdx = idx;
    pickCount = 0;
    E.startStep();

    const step = BL.STEPS[idx];
    if(!step) return;

    /* step dots */
    renderDots(idx);

    /* top bar title */
    const gtbTitle = $('gtbTitle');
    if(gtbTitle) gtbTitle.textContent = step.title;

    /* scene image — fade transition */
    const img = $('sceneImg');
    if(img){
      img.classList.add('loading');
      const src = BL.IMAGES[idx] || BL.IMAGES[0];
      const tmp = new Image();
      tmp.onload = ()=>{ img.src = src; img.classList.remove('loading'); };
      tmp.onerror = ()=>{ img.classList.remove('loading'); };
      tmp.src = src;
    }

    /* mission badge */
    const smbIcon = $('smbIcon'), smbStep = $('smbStep'), smbTitle = $('smbTitle');
    if(smbIcon) smbIcon.textContent = step.icon;
    if(smbStep) smbStep.textContent = `STEP ${step.id} / ${BL.STEPS.length}`;
    if(smbTitle) smbTitle.textContent = step.title;

    /* deadline */
    const dl = $('deadlineLabel');
    if(dl) dl.textContent = step.deadline;

    /* situation */
    const sitTag = $('sitTag'), sitText = $('sitText');
    if(sitTag) sitTag.textContent = step.tag;
    if(sitText) sitText.textContent = step.situation;

    /* render floating choice buttons */
    renderChoices(step);

    /* update live panel */
    updateLive();
  }

  /* ══════════════════════════════════════════════
     STEP DOTS
  ══════════════════════════════════════════════ */
  function renderDots(current){
    const wrap = $('stepDotsWrap');
    if(!wrap) return;
    wrap.innerHTML = '';
    BL.STEPS.forEach((_,i)=>{
      const d = document.createElement('div');
      d.className = 'step-dot'+(i<current?' done':i===current?' active':'');
      wrap.appendChild(d);
    });
  }

  /* ══════════════════════════════════════════════
     FLOATING CHOICES
  ══════════════════════════════════════════════ */
  function renderChoices(step){
    const wrap = $('floatingChoices');
    if(!wrap) return;
    wrap.innerHTML = '';
    pickCount = 0;

    step.choices.forEach((ch, ci)=>{
      const btn = document.createElement('button');
      btn.className = 'fc-btn';
      btn.style.animationDelay = (ci * 0.07)+'s';
      btn.innerHTML = `
        <span class="fc-icon">${ch.icon}</span>
        <div class="fc-body">
          <div class="fc-title">${ch.title}</div>
          <div class="fc-desc">${ch.desc}</div>
        </div>
        <span class="fc-tag">${ch.tag}</span>
      `;

      btn.addEventListener('click', ()=> onChoicePick(btn, ch, step));
      wrap.appendChild(btn);
    });
  }

  /* ══════════════════════════════════════════════
     CHOICE PICKED
  ══════════════════════════════════════════════ */
  function onChoicePick(btn, choice, step){
    if(btn.classList.contains('selected')) return;

    pickCount++;
    btn.classList.add('selected');

    /* show order pip */
    const pip = document.createElement('span');
    pip.className = 'order-pip';
    pip.textContent = pickCount;
    btn.appendChild(pip);

    /* record */
    E.pick(choice);
    addLog(step.id, choice.title, E.getState().log.slice(-1)[0]?.elapsed || '0');
    updateLive();

    /* After 2 picks (or 1 for last step), advance */
    const isLast = stepIdx === BL.STEPS.length - 1;
    const threshold = isLast ? 1 : 2;

    if(pickCount >= threshold){
      /* fade out non-selected */
      document.querySelectorAll('.fc-btn:not(.selected)').forEach(b=> b.classList.add('faded'));

      E.advance();
      setTimeout(()=>{
        if(E.done()){
          stopTimer();
          goLoading();
        } else {
          loadStep(stepIdx + 1);
        }
      }, 900);
    }
  }

  /* ══════════════════════════════════════════════
     LIVE PANEL UPDATE
  ══════════════════════════════════════════════ */
  function updateLive(){
    const lv = E.getLive();
    const lpR = $('lpResponse'), lpE = $('lpExplore'), lpS = $('lpSocial'), lpP = $('lpPlan');
    if(lpR) lpR.textContent = lv.resp;
    if(lpE) lpE.style.width = lv.explore+'%';
    if(lpS) lpS.style.width = lv.social+'%';
    if(lpP) lpP.textContent = lv.plan;
  }

  /* ══════════════════════════════════════════════
     BEHAVIOR LOG
  ══════════════════════════════════════════════ */
  function addLog(stepId, title, elapsed){
    const list = $('logList');
    if(!list) return;
    const e = document.createElement('div');
    e.className = 'log-entry';
    e.innerHTML = `<span class="log-s">S${stepId}</span><span class="log-t">${title.slice(0,20)}…</span><span class="log-ms">${elapsed}s</span>`;
    list.prepend(e);
    while(list.children.length > 5) list.lastChild.remove();
  }

  /* ══════════════════════════════════════════════
     HINT
  ══════════════════════════════════════════════ */
  function onHint(){
    if(hintsLeft <= 0) return;
    hintsLeft--;
    $('hintLeft').textContent = hintsLeft;
    E.addHint();
    const step = BL.STEPS[stepIdx];
    const body = $('hintBody');
    if(body) body.innerHTML = `<strong>💡 힌트</strong><p>${step?.hint||'다양한 접근이 가능합니다.'}</p>`;
    $('hintOverlay')?.classList.remove('hidden');
  }

  /* ══════════════════════════════════════════════
     LOADING → RESULT
  ══════════════════════════════════════════════ */
  function goLoading(){
    show('screenLoading');
    const fill = $('loadFill');
    const items = ['ls1','ls2','ls3','ls4','ls5'];
    let p = 0, i = 0;
    // reset
    items.forEach(id => { const el=$(id); if(el){el.classList.remove('on','done');} });
    if(fill) fill.style.width = '0%';

    const iv = setInterval(()=>{
      p += 3;
      if(fill) fill.style.width = Math.min(p,100)+'%';
      if(i < items.length && p >= (i+1)*20){
        const el = $(items[i]); if(el) el.classList.add('on');
        setTimeout(()=>{ const el=$(items[i]); if(el){el.classList.remove('on');el.classList.add('done');} },500);
        i++;
      }
      if(p >= 100){ clearInterval(iv); setTimeout(showResult, 600); }
    }, 70);
  }

  /* ══════════════════════════════════════════════
     RESULT
  ══════════════════════════════════════════════ */
  function showResult(){
    show('screenResult');

    const res = E.getResult();
    const st = E.getState();

    /* header */
    $('resultBadge').textContent = res.name;
    $('resultH').textContent = '당신의 학습 성향: ' + res.name;
    $('resultSub').textContent = res.desc;

    /* insights */
    $('ins1').textContent = res.insights[0];
    $('ins2').textContent = res.insights[1];
    $('ins3').textContent = res.insights[2];

    /* radar */
    const ctx = $('resultRadar');
    if(ctx){
      if(radarChart){ radarChart.destroy(); radarChart = null; }
      radarChart = new Chart(ctx, {
        type:'radar',
        data:{
          labels: BL.AXES.map(a=>a.lbl.split(' ')[0]),
          datasets:[{ data: E.getRadar(),
            backgroundColor:'rgba(37,99,235,.15)', borderColor:'#2563eb',
            borderWidth:2, pointBackgroundColor:'#7c3aed', pointBorderColor:'#fff', pointBorderWidth:2, pointRadius:5 }]
        },
        options:{ scales:{ r:{ min:0, max:100, ticks:{display:false}, grid:{color:'rgba(13,27,62,.08)'}, pointLabels:{font:{size:11,family:'Noto Sans KR'},color:'#4b5563'} }}, plugins:{legend:{display:false}}, animation:{duration:1200} }
      });
    }

    /* timeline */
    const tl = $('timeline');
    if(tl){
      tl.innerHTML = '';
      st.log.forEach((entry, i)=>{
        const step = BL.STEPS[i]||{};
        const div = document.createElement('div');
        div.className = 'tl-item done';
        div.innerHTML = `<div class="tl-dot">${step.icon||'●'}</div><div class="tl-l">${step.title||'S'+(i+1)}</div><div class="tl-ms">${entry.elapsed}s</div><div class="tl-ch">${(entry.choice?.title||'').slice(0,18)}…</div>`;
        tl.appendChild(div);
      });
    }

    /* axis bars */
    const al = $('axisList');
    if(al){
      al.innerHTML = '';
      E.getAxes().forEach(a=>{
        const pct = a.pct;
        const div = document.createElement('div');
        div.className = 'axis-item';
        div.innerHTML = `
          <div class="axis-lbl-row"><span class="axis-l">${a.lbl}</span><span class="axis-r">${a.rlbl}</span></div>
          <div class="axis-track">
            <div class="axis-fill" style="width:0%"></div>
            <div class="axis-marker" style="left:calc(0% - 7px)"></div>
          </div>`;
        al.appendChild(div);
        // animate after paint
        requestAnimationFrame(()=>requestAnimationFrame(()=>{
          div.querySelector('.axis-fill').style.width = pct+'%';
          div.querySelector('.axis-marker').style.left = `calc(${pct}% - 7px)`;
        }));
      });
    }

    /* recommendations */
    const rg = $('recoGrid');
    if(rg){
      rg.innerHTML = res.reco.map(r=>`
        <div class="reco-card">
          <div class="reco-ic">${r.icon}</div>
          <div class="reco-tt">${r.title}</div>
          <div class="reco-tx">${r.text}</div>
        </div>`).join('');
    }
  }

  /* ══════════════════════════════════════════════
     COPY REPORT
  ══════════════════════════════════════════════ */
  function copyReport(){
    const res = E.getResult();
    const st = E.getState();
    let txt = `BehaviorLens™ 행동 분석 리포트\n\n성향: ${res.name}\n${res.desc}\n\n`;
    E.getAxes().forEach(a=> txt+=`${a.lbl} ←${a.pct}% | ${100-a.pct}%→ ${a.rlbl}\n`);
    txt += '\n행동 타임라인\n';
    st.log.forEach((l,i)=>{ const s=BL.STEPS[i]||{}; txt+=`${i+1}. ${s.title}: ${l.choice?.title} (${l.elapsed}s)\n`; });
    navigator.clipboard?.writeText(txt).then(()=>{
      const btn = $('copyBtn');
      if(btn){ btn.textContent='✓ 복사됨'; setTimeout(()=>btn.textContent='📋 리포트 복사',2000); }
    });
  }

  /* ── boot ── */
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
