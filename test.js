// Run with: node test.js
// Extracts the <script id="bunkit-logic"> block from index.html and checks it.
const fs = require('fs');
const vm = require('vm');
const html = fs.readFileSync(__dirname + '/index.html', 'utf8');
const m = html.match(/<script id="bunkit-logic">([\s\S]*?)<\/script>/);
if (!m) { console.error('logic block not found'); process.exit(1); }
const ctx = {};
vm.runInNewContext(m[1] + '\nthis.BunkLogic = BunkLogic;', ctx);
const L = ctx.BunkLogic;

let pass = 0, fail = 0;
const eq = (name, got, want) => {
  const ok = JSON.stringify(got) === JSON.stringify(want);
  ok ? pass++ : fail++;
  if (!ok) console.log(`FAIL ${name}: got ${JSON.stringify(got)}, want ${JSON.stringify(want)}`);
};

// PRD worked examples at 75%
eq('30/36 safe', L.evaluate(30, 36, 75), { state: 'safe', percent: 30 / 36 * 100, count: 4 });
eq('27/36 on the line', L.evaluate(27, 36, 75).state, 'on-the-line');
eq('27/36 bunk 0', L.canBunk(27, 36, 75), 0);
eq('20/30 below', L.evaluate(20, 30, 75).count, 10);
eq('20/30 state', L.evaluate(20, 30, 75).state, 'below');

// Verify results by simulation for many inputs and targets
const simBunk = (A, T, p) => { let b = 0; while (100 * A >= p * (T + b + 1)) b++; return b; };
const simAttend = (A, T, p) => { let x = 0; while (100 * (A + x) < p * (T + x)) x++; return x; };
for (const p of [1, 33, 50, 60, 65, 67, 70, 75, 80, 85, 90, 99]) {
  for (let T = 1; T <= 60; T++) for (let A = 0; A <= T; A++) {
    if (L.status(A, T, p) === 'safe') eq(`bunk ${A}/${T}@${p}`, L.canBunk(A, T, p), simBunk(A, T, p));
    else eq(`attend ${A}/${T}@${p}`, L.mustAttend(A, T, p), simAttend(A, T, p));
  }
}

// Edge cases
eq('empty', L.evaluate(null, 36, 75).state, 'empty');
eq('held 0', L.evaluate(0, 0, 75).state, 'no-classes');
eq('attended > held', L.evaluate(10, 5, 75), { state: 'error', error: 'attended-gt-held' });
eq('negative', L.validate(-1, 5, 75), 'not-whole');
eq('decimal', L.validate(1.5, 5, 75), 'not-whole');
eq('bad target 0', L.validate(1, 5, 0), 'bad-target');
eq('bad target 101', L.validate(1, 5, 101), 'bad-target');
eq('100% unreachable', L.evaluate(9, 10, 100).state, 'unreachable');
eq('100% perfect', L.evaluate(10, 10, 100).state, 'on-the-line');
eq('80% target', L.evaluate(20, 30, 80).count, 20);

// What-if and formatting
const w = L.whatIf(30, 36, 2);
eq('what-if bunk', L.fmt(w.bunk), '78.9');
eq('what-if attend', L.fmt(w.attend), '84.2');
eq('fmt 66.666', L.fmt(200 / 3), '66.7');
eq('fmt 74.96 stays below', L.status(7496, 10000, 75), 'below');

console.log(`${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
