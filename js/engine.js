/* ============================================================
   BehaviorLens™  |  engine.js  — Analysis Engine
============================================================ */
window.BL = window.BL || {};

BL.Engine = (function(){
  let state = {};

  function reset(){
    state = {
      step: 0,
      scores: { visual:0,auditory:0,kinesthetic:0,reading:0,independent:0,cooperative:0,intuitive:0,sensing:0,global:0,linear:0,active:0,reflective:0,judging:0,perceiving:0 },
      log: [],
      firstRT: null,
      stepStart: null,
      hints: 0,
      totalSteps: BL.STEPS.length
    };
  }

  function startStep(){ state.stepStart = Date.now(); }

  function pick(choice){
    const elapsed = state.stepStart ? ((Date.now()-state.stepStart)/1000) : 0;
    if(state.firstRT === null) state.firstRT = elapsed;

    const ax = choice.axis;
    if(ax && state.scores.hasOwnProperty(ax)) state.scores[ax]++;
    if(choice.social) state.scores.cooperative += choice.social;
    if(choice.plan > 0) state.scores.judging += choice.plan;
    else state.scores.perceiving++;

    state.log.push({ stepId: BL.STEPS[state.step].id, choice, elapsed: elapsed.toFixed(1) });
  }

  function advance(){ state.step++; }
  function done(){ return state.step >= state.totalSteps; }
  function addHint(){ state.hints++; state.scores.cooperative += 0.5; }

  function getResult(){
    const s = state.scores;
    for(const t of BL.RESULT_TYPES) if(t.cond(s)) return t;
    return BL.RESULT_TYPES[BL.RESULT_TYPES.length-1];
  }

  function getRadar(){
    const s = state.scores;
    return BL.AXES.map(a=>{
      const l = s[a.key]||0, r = s[a.opp]||0, tot = l+r||1;
      return Math.round((l/tot)*100);
    });
  }

  function getAxes(){
    const s = state.scores;
    return BL.AXES.map(a=>{
      const l = s[a.key]||0, r = s[a.opp]||0, tot = l+r||1;
      return { lbl:a.lbl, rlbl:a.rlbl, pct: Math.round((l/tot)*100) };
    });
  }

  function getLive(){
    const s = state.scores;
    const done = state.log.length || 1;
    const socMax = done * 3;
    return {
      resp: state.firstRT !== null ? state.firstRT.toFixed(1)+'s' : '—',
      explore: Math.min(100, ((s.visual+s.reading+s.sensing)/done)*40),
      social: Math.min(100, (s.cooperative/socMax)*100),
      plan: s.judging > s.perceiving ? 'Structured' : 'Adaptive'
    };
  }

  function getState(){ return state; }

  return { reset, startStep, pick, advance, done, addHint, getResult, getRadar, getAxes, getLive, getState };
})();
