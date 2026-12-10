(function () {
'use strict';
var C = window.LangCalc, D = null;
var $ = function (s) { return document.querySelector(s); };
function f2(x, n) { n = (n === undefined) ? 2 : n; return (x === null || x === undefined || isNaN(x)) ? '-' : Number(x).toFixed(n); }
function esc(s) { return String(s === null || s === undefined ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function okb(b) { return b === null ? '<span class="warn">n/a (input missing)</span>' : (b ? '<span class="ok">PASS 通过</span>' : '<span class="ng">FAIL 不满足</span>'); }
function fileLinks(fs, keys) { return '<span class="files">' + keys.filter(function (k) { return fs[k]; }).map(function (k) { return '<a href="' + esc(fs[k]) + '" target="_blank" rel="noopener">' + k + '</a>'; }).join('') + '</span>'; }
function pageLinks(m) { return '<a href="' + esc(m.url_zh) + '" target="_blank" rel="noopener">产品页</a> · <a href="' + esc(m.url_en) + '" target="_blank" rel="noopener">EN page</a>'; }
// Terrain presets: DEFAULT values shown in editable fields. They are NOT project data - verify against GB 50009-2012 section 8.2.1 and your site.
var TERRAIN = { A: { K: 1.284, alpha: 0.24, zmin: 5 }, B: { K: 1.0, alpha: 0.30, zmin: 10 }, C: { K: 0.544, alpha: 0.44, zmin: 15 }, D: { K: 0.262, alpha: 0.60, zmin: 30 } };
function applyTerrain() { var t = TERRAIN[$('#terr').value]; $('#K').value = t.K; $('#alpha').value = t.alpha; $('#zmin').value = t.zmin; }

fetch('data/models.json').then(function (r) { return r.json(); }).then(function (d) { D = d; $('#gen').textContent = d.generation;
  $('#model').innerHTML = d.models.map(function (m) { return '<option value="' + m.code + '">' + m.code + ' · ' + esc(m.name_zh) + ' (' + m.p.height + ' m, ' + m.p.watt + ' W, ' + m.p.efficacy + ' lm/W)</option>'; }).join(''); run(); });
function run() { if (!D) return; var m = D.models.find(function (x) { return x.code === $('#model').value; }); if (!m) return; var p = m.p;
  var inp = { W: +$('#w').value, S: +$('#s').value, arr: $('#arr').value, U: +$('#u').value, K: +$('#k').value, Et: +$('#et').value, LPDmax: $('#lpd').value === '' ? null : +$('#lpd').value };
  var r = C.lightCalc(p, inp, D.min_efficacy); if (!r) { $('#out').innerHTML = '<p class="warn">请输入有效的路宽、杆距与目标照度。</p>'; return; }
  var est = (m.photometry && m.photometry.roadway_estimates) || [];
  $('#out').innerHTML = '<div class="card"><h3>' + m.code + ' · ' + esc(m.name_zh) + ' / ' + esc(m.name_en) + '</h3><p>' + pageLinks(m) + ' · ' + esc(m.standard_zh) + '</p>' +
  '<table><tr><td>langlide.com 参数 (generation ' + esc(m.generation) + ')</td><td>杆高 ' + p.height + ' m · ' + p.watt + ' W · ' + p.flux + ' lm · ' + p.efficacy + ' lm/W · ' + (p.cct === undefined ? '' : p.cct + ' K') + ' · ' + esc(p.ies_type || '') + '</td></tr>' +
  '<tr><td>整灯光效 ≥ ' + D.min_efficacy + ' lm/W (catalog 公布最低值)</td><td>' + okb(r.effOk) + '</td></tr>' +
  '<tr><td>维持平均照度 Eav = Φ·N·U·K/(W·S)</td><td>' + f2(r.Eav) + ' lx vs 目标 ' + inp.Et + ' lx → ' + okb(r.eavOk) + '</td></tr>' +
  '<tr><td>照明功率密度 LPD = P·N/(W·S)</td><td>' + f2(r.LPD, 3) + ' W/m² ' + (inp.LPDmax !== null ? 'vs 上限 ' + inp.LPDmax + ' → ' + okb(r.lpdOk) : '(未输入上限 no limit entered)') + '</td></tr>' +
  '<tr><td>满足目标照度的最大杆距</td><td>' + f2(r.Smax, 1) + ' m</td></tr><tr><td>间距/杆高 S/H</td><td>' + f2(r.SH) + '</td></tr></table>' +
  (est.length ? '<h4>langlide.com 公开配光路面估算 Published roadway estimates</h4><table><tr><th>布置</th><th>路宽 m</th><th>杆距 m</th><th>Eav lx</th><th>U0</th></tr>' + est.map(function (e) { return '<tr><td>' + esc(e.layout_zh) + ' / ' + esc(e.layout_en) + '</td><td>' + e.road_width_m + '</td><td>' + e.spacing_m + '</td><td>' + e.e_avg_lx + '</td><td>' + e.u0 + '</td></tr>'; }).join('') + '</table>' : '') +
  '<p>配光与 BIM 文件 Photometry & BIM: ' + fileLinks(m.files, ['optics.ies', 'optics.ldt', 'outline.dxf', 'model-bim.ifc', 'anchor-template.dxf', 'zh.pdf']) + '</p>' +
  '<p class="warn">利用系数 U、维护系数 K、目标照度、LPD 上限均为用户输入（默认值取自 langlide.com 工程指南示例，不是 CJJ 45 道路等级标准值）；N = 每个杆距区段内灯具数（单侧 1，双侧 2）。均匀度 U0、眩光 TI、环境比 SR 须以 .ies 逐点计算并按 CJJ 45-2015 复核。</p></div>'; }
document.addEventListener('change', run); document.addEventListener('input', run);
})();
