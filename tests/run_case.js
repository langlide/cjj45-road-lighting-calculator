'use strict';
module.exports = function (calc, c) { return calc.lightCalc(c.model, c.inputs, c.minEff); };
module.exports.assert = function (calc, a) { if (a.fn === 'none') return calc.lightCalc({ height: 8, watt: 1, flux: 1, efficacy: 1 }, { W: 0, S: 30, arr: 'single', U: 1, K: 1, Et: 8, LPDmax: null }, 180) === null ? 0 : 1; throw new Error('unknown ' + a.fn); };
