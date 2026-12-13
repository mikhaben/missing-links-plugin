/* Missing Links engine v2.1 (8 Dec 2026, after ChatGPT's science check 1). Pure functions, no DOM, no storage.
   Spec: /mnt/project-files/missing-links/engine/ENGINE-SPEC.md. Tests: ml-engine.test.js (node ml-engine.test.js).

   THE QUESTION, per option k:  W_k = "if you take option k, will you call it a keep on the check date?"
   1 Start     p0 = (1 + keeps) / (2 + keeps + stops)            your own record so far; 50% with none      [standard: Laplace's rule]
   2 Record    r_i = (m_level*KAPPA + right_i) / (KAPPA + right_i + wrong_i), held within [R_MIN, R_MAX]    [standard: Beta counts; starts are ours]
   2b Signal   v2.1: a voice's pull is a likelihood ratio, not its hit rate. From four counts on the options you took
               (for+keep fk, for+stop fs, against+keep ak, against+stop as):
               a = (m*KAPPA + fk) / (KAPPA + fk + ak)   how often it backed what you kept
               b = (m*KAPPA + as) / (KAPPA + fs + as)   how often it opposed what you stopped
               a "for" lean multiplies the odds by a / (1 - b); an "against" lean divides them by b / (1 - a).
               With no counts a = b = m, so this equals v2. A voice that backs everything tends to a / (1 - b) = 1: no lift.
               A record with only held/missed totals (v2) cannot be split, so it is not used: the start stands.            [standard: likelihood ratio]
   3 Weight    w_i = trust_i * ln(LR_i), each side held within [0, ln 9]                                     [standard: log-odds weight; trust as a power = log-pool weight]
   4 Overlap   on each side of an option, sort weights high to low: the j-th counts w * (1 - rho)^(j-1)      [ceiling 1/rho is standard; the step-down shape is ours]
   5 Result    logit P(W_k) = logit(p0) + For_k - Against_k                                                 [standard: odds form of Bayes' rule]
   6 Pick      P(you pick k) = odds_k^TAU / sum of odds^TAU      the sealed guess                           [Luce choice rule; using it here is ours]
   7 Scores    pick guess: sum_k (g_k - 1[k = pick])^2, against 1 - 1/K.  outcome: (P(W_pick) - kept)^2, against 0.25   [standard: Brier]
   8 Test      value of settling an assumption that an option depends on, before you pick                    [standard: expected value of perfect information; the inputs are ours] */
var MLEngine = (function () {
  var CFG = {
    LEVEL_MEAN: [0.5, 0.6, 0.7],   // chance a lean is right, before any outcome, by level 0/1/2. Ours, untested.
    KAPPA: 5,                      // the start counts as 5 outcomes. Ours.
    R_MIN: 0.5, R_MAX: 0.9,        // a voice never counts against its own lean, and never above odds 9. Ours.
    TRUST: { off: 0, less: 0.5, usual: 1, more: 2 },
    OVERLAP: { separate: 0, some: 0.5, echo: 0.8 },   // rho. 0.5: agreeing voices never add up to more than 2. Ours; ceiling form is standard.
    OVERLAP_DEFAULT: 'some',
    TAU: 1                         // how tightly your pick follows the numbers. Ours.
  };
  var clamp = function (x, a, b) { return Math.max(a, Math.min(b, x)); };
  var logit = function (p) { return Math.log(p / (1 - p)); };
  var expit = function (x) { return 1 / (1 + Math.exp(-x)); };

  /* 1. start: hist = {keep, stop} over this person's checked decisions */
  function startGuess(hist) { var k = (hist && hist.keep) || 0, s = (hist && hist.stop) || 0; return (1 + k) / (2 + k + s); }

  /* 2. a voice's record. level 0..2, rec = {held, missed} */
  function reliability(level, rec) {
    var m = CFG.LEVEL_MEAN[level] != null ? CFG.LEVEL_MEAN[level] : CFG.LEVEL_MEAN[0];
    var h = (rec && rec.held) || 0, x = (rec && rec.missed) || 0;
    var al = m * CFG.KAPPA + h, be = (1 - m) * CFG.KAPPA + x, raw = al / (al + be);
    var K = CFG.KAPPA, c = rec || {}, fk = c.fk || 0, fs = c.fs || 0, ak = c.ak || 0, as = c.as || 0, cells = fk + fs + ak + as;
    var a = (m * K + fk) / (K + fk + ak), b = (m * K + as) / (K + fs + as), top = CFG.R_MAX / (1 - CFG.R_MAX);
    var lrFor = clamp(a / (1 - b), 1, top), lrAgainst = clamp(b / (1 - a), 1, top);
    if (cells) { h = fk + as; x = fs + ak; al = m * K + h; be = (1 - m) * K + x; raw = al / (al + be); }
    return { al: al, be: be, raw: raw, r: clamp(raw, CFG.R_MIN, CFG.R_MAX), real: cells, legacy: !cells && ((rec && rec.held) || 0) + ((rec && rec.missed) || 0),
      a: a, b: b, lrFor: lrFor, lrAgainst: lrAgainst, cells: { fk: fk, fs: fs, ak: ak, as: as }, startShare: K / (K + cells) };
  }

  /* 4. overlap on one side: weights (all > 0) -> discounted total, plus each voice's share */
  function side(ws, rho) {
    var idx = ws.map(function (w, i) { return i; }).sort(function (a, b) { return ws[b] - ws[a] || a - b; });
    var tot = 0, part = ws.map(function () { return 0; });
    idx.forEach(function (i, j) { part[i] = ws[i] * Math.pow(1 - rho, j); tot += part[i]; });
    return { total: tot, part: part };
  }

  /* 3-5. voices = [{who, level, lean:{A:-1|0|1}, trust:'usual', rec:{held,missed}}], keys = ['A','B','C']
     returns {p0, rho, voices:[{who,r,al,be,real,t,f,ft,w}], works:{A:p}, detail:{A:{for,against,nFor,nAgainst,counted:{who:signed}}}} */
  function works(voices, keys, o) {
    o = o || {};
    var rho = o.rho != null ? o.rho : CFG.OVERLAP[o.overlap || CFG.OVERLAP_DEFAULT];
    var p0 = o.p0 != null ? o.p0 : startGuess(o.hist);
    var V = voices.map(function (v) {
      var R = reliability(v.level, v.rec), t = CFG.TRUST[v.trust || 'usual']; if (t == null) t = 1;
      var f = R.lrFor;
      return { who: v.who, lean: v.lean || {}, r: R.r, raw: R.raw, al: R.al, be: R.be, real: R.real, a: R.a, b: R.b, t: t, f: f, ft: Math.pow(f, t), w: t * Math.log(f),
        fAgainst: R.lrAgainst, wAgainst: t * Math.log(R.lrAgainst) };
    });
    var seen = {}; V = V.filter(function (v) { if (v.who != null && seen[v.who]) return false; if (v.who != null) seen[v.who] = 1; return true; });  /* one source counts once */
    var W = {}, D = {};
    keys.forEach(function (k) {
      var F = [], A = [], Fi = [], Ai = [];
      V.forEach(function (v, i) { var l = +(v.lean[k]) || 0; if (!l) return; if (l > 0) { if (v.w > 0) { F.push(v.w); Fi.push(i); } } else if (v.wAgainst > 0) { A.push(v.wAgainst); Ai.push(i); } });
      var sf = side(F, rho), sa = side(A, rho), counted = {};
      Fi.forEach(function (i, j) { counted[i] = sf.part[j]; }); Ai.forEach(function (i, j) { counted[i] = -sa.part[j]; });
      D[k] = { 'for': sf.total, against: sa.total, nFor: F.length, nAgainst: A.length, counted: counted };
      W[k] = expit(logit(p0) + sf.total - sa.total);
    });
    return { p0: p0, rho: rho, voices: V, works: W, detail: D };
  }

  /* 6. sealed guess of the pick */
  function pickGuess(W, keys, tau) {
    tau = tau == null ? CFG.TAU : tau; var o = {}, s = 0;
    keys.forEach(function (k) { var w = clamp(W[k], 1e-6, 1 - 1e-6); o[k] = Math.pow(w / (1 - w), tau); s += o[k]; });
    keys.forEach(function (k) { o[k] = o[k] / s; }); return o;
  }

  /* the walk the page draws: start, then after each voice in the order given, using only the voices so far.
     Keeps the old contract: [{who, post, r, al, be, t, f, ft}] and adds works, lean, counted. */
  function steps(voices, keys, o) {
    var out = [], base = works([], keys, o);
    out.push({ who: 'Start', works: base.works, post: pickGuess(base.works, keys) });
    for (var j = 1; j <= voices.length; j++) {
      var R = works(voices.slice(0, j), keys, o), v = R.voices[j - 1], c = {};
      keys.forEach(function (k) { c[k] = R.detail[k].counted[j - 1] || 0; });
      out.push({ who: v.who, r: v.r, raw: v.raw, al: v.al, be: v.be, real: v.real, t: v.t, f: v.f, ft: v.ft, w: v.w, lean: v.lean, counted: c, works: R.works, post: pickGuess(R.works, keys) });
    }
    return out;
  }

  /* 7. scores */
  function brierPick(g, pick) { if (!g || !(pick in g)) return null; return Object.keys(g).reduce(function (s, k) { return s + Math.pow(g[k] - (k === pick ? 1 : 0), 2); }, 0); }
  function brierPickBase(K) { return 1 - 1 / K; }
  function brierOutcome(p, kept) { if (typeof kept !== 'boolean' || !(p >= 0 && p <= 1)) return null; return Math.pow(p - (kept ? 1 : 0), 2); }
  /* rows = [{p, kept}] for checked decisions (verdict keep or stop) */
  function scoreboard(rows) {
    var n = rows.length; if (!n) return { n: 0 };
    rows = rows.filter(function (x) { return typeof x.kept === 'boolean' && x.p >= 0 && x.p <= 1; }); n = rows.length; if (!n) return { n: 0 };
    var b = 0, e = 0, a = 0; rows.forEach(function (x) { b += brierOutcome(x.p, x.kept); e += x.p; a += x.kept ? 1 : 0; });
    return { n: n, brier: b / n, base: 0.25, expectedKeeps: e, actualKeeps: a, enough: n >= 20 };
  }

  /* what a check date does. verdict 'keep' | 'stop' | 'change' (change counts nothing).
     Returns the changes, never applies them: [{who, right:true|false}], plus hist and level tallies. */
  function outcome(voices, pick, verdict) {
    if (verdict !== 'keep' && verdict !== 'stop') return { voices: [], hist: null, levels: [] };
    var good = verdict === 'keep', vs = [], lv = [];
    voices.forEach(function (v) { var l = +((v.lean || {})[pick]) || 0; if (!l) return; var right = (l > 0) === good; vs.push({ who: v.who, right: right, cell: (l > 0 ? 'f' : 'a') + (good ? 'k' : 's') }); lv.push({ level: v.level, right: right }); });
    return { voices: vs, hist: good ? 'keep' : 'stop', levels: lv };
  }
  /* did the levels earn their starts? lvl = {0:{held,missed},1:{..},2:{..}} */
  function levelReport(lvl) {
    return [0, 1, 2].map(function (L) { var x = (lvl && lvl[L]) || {}, h = x.held || 0, m = x.missed || 0; return { level: L, assumed: CFG.LEVEL_MEAN[L], n: h + m, right: h, rate: h + m ? h / (h + m) : null }; });
  }

  /* 8. which test first. W = works map; gates = [{id, option, conf}] conf in 0..1 = chance the assumption holds;
     an option only works if every assumption it depends on holds. Payoff: 1 for a keep, 0 otherwise.
     Returns {now:{A:q}, best, value, tests:[{id, option, value, ifTrue, ifFalse}]} sorted by value. */
  function testValue(W, keys, gates) {
    gates = gates || [];
    var q = {}; keys.forEach(function (k) { q[k] = W[k]; });
    gates.forEach(function (g) { if (q[g.option] != null) q[g.option] *= g.conf; });
    var best = keys.slice().sort(function (a, b) { return q[b] - q[a]; })[0], v0 = q[best];
    var tests = gates.filter(function (g) { return q[g.option] != null && g.conf > 0 && g.conf < 1; }).map(function (g) {
      var others = -Infinity, ob = null; keys.forEach(function (k) { if (k !== g.option && q[k] > others) { others = q[k]; ob = k; } });
      if (others === -Infinity) others = 0;
      var up = q[g.option] / g.conf, t = up > others ? g.option : ob;
      return { id: g.id, option: g.option, value: g.conf * Math.max(up, others) + (1 - g.conf) * others - v0, ifTrue: t, ifFalse: ob };
    }).sort(function (a, b) { return b.value - a.value; });
    return { now: q, best: best, value: v0, tests: tests };
  }

  return { CFG: CFG, startGuess: startGuess, reliability: reliability, works: works, pickGuess: pickGuess, steps: steps,
    brierPick: brierPick, brierPickBase: brierPickBase, brierOutcome: brierOutcome, scoreboard: scoreboard,
    outcome: outcome, levelReport: levelReport, testValue: testValue, logit: logit, expit: expit };
})();
if (typeof module !== 'undefined') module.exports = MLEngine;
