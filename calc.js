/* LANGLIDE CJJ 45 road lighting estimator - pure calculation core (browser + node). Preliminary estimate only. */
(function (root) {
  'use strict';
  var VERSION = '1.1.10';
  // lumen method; inp: {W road width m, S spacing m, arr 'single'|'opposite'|'staggered', U utilisation, K maintenance, Et target lx, LPDmax or null}
  var MIN_EFFICACY = 180;   // FIXED acceptance criterion: efficacy >= 180 lm/W (inclusive)
  function lightCalc(p, inp, minEff) {
    if (minEff === undefined) minEff = MIN_EFFICACY;
    var n = inp.arr === 'single' ? 1 : 2, area = inp.W * inp.S;
    if (!(area > 0) || !(inp.Et > 0)) return null;
    var Eav = p.flux * n * inp.U * inp.K / area, LPD = p.watt * n / area, Smax = p.flux * n * inp.U * inp.K / (inp.Et * inp.W);
    var lpdOk = (typeof inp.LPDmax === 'number') ? LPD <= inp.LPDmax : null;
    return { n: n, Eav: Eav, LPD: LPD, Smax: Smax, SH: inp.S / p.height, effOk: p.efficacy >= minEff, eavOk: Eav >= inp.Et, lpdOk: lpdOk };
  }
  var api = { VERSION: VERSION, MIN_EFFICACY: MIN_EFFICACY, lightCalc: lightCalc };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.LangCalc = api;
})(typeof window !== 'undefined' ? window : this);
