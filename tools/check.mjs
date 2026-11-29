// カレンダーマスターのデータ検証。使い方: node tools/check.mjs [index.htmlのパス]
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const file = process.argv[2] ?? fileURLToPath(new URL('../index.html', import.meta.url));
const html = readFileSync(file, 'utf8');
const script = html.match(/<script>([\s\S]*)<\/script>/)?.[1];
if (!script) { console.error('index.html に <script> が見つかりません'); process.exit(1); }

const problems = [];
const bad = (msg) => problems.push(msg);

try { new vm.Script(script); } catch (e) { bad(`JSの構文エラー: ${e.message}`); }

// IC と DAYS だけを取り出して評価する（DOM には触れない）
const cut = (start, end) => { const i = script.indexOf(start); return script.slice(i, script.indexOf(end, i) + end.length); };
const head = script.slice(0, script.indexOf('const icon=n=>')).replace(/^\s*"use strict";/, '');
const daysSrc = cut('const DAYS=[', '\n];');
const version = script.match(/const VERSION='([^']+)'/)?.[1] ?? '(なし)';
const yearSrc = script.match(/const YEAR=(\d+)/)?.[1];
const { IC, DAYS } = vm.runInNewContext(`${head};${daysSrc};({IC,DAYS})`, {});

const year = Number(yearSrc ?? 2026);
const yOf = (d) => d.y ?? year;
const label = (d) => `${yOf(d)}/${d.m}/${d.d}`;
let prev = null;
const seen = new Set();
for (const d of DAYS) {
  const dt = new Date(yOf(d), d.m - 1, d.d);
  if (seen.has(label(d))) bad(`${label(d)}: 日付が重複`);
  seen.add(label(d));
  if (prev && dt - prev !== 864e5) bad(`${label(d)}: 前の日から連続していない`);
  prev = dt;
  for (const k of ['theme', 'icon', 'intro', 'say', 'parent']) if (!d[k]) bad(`${label(d)}: ${k} が空`);
  if (!IC[d.icon]) bad(`${label(d)}: イラスト "${d.icon}" が IC に無い`);
  if (!Array.isArray(d.qs) || d.qs.length !== 2) bad(`${label(d)}: qs は2問にする`);
  for (const q of d.qs ?? []) {
    if (!q.q || !q.e) bad(`${label(d)}: 問題文 q か解説 e が空`);
    if (!Array.isArray(q.c) || q.c.length !== 3) { bad(`${label(d)} 「${q.q}」: 選択肢は3つにする`); continue; }
    const textOnly = !q.c[0][0];
    for (const [ic] of q.c) {
      if (textOnly !== !ic) bad(`${label(d)} 「${q.q}」: イラスト付きと文字だけの選択肢が混在`);
      if (ic && !IC[ic]) bad(`${label(d)} 「${q.q}」: イラスト "${ic}" が IC に無い`);
    }
    if (textOnly && q.c.some(([, t]) => !t)) bad(`${label(d)} 「${q.q}」: 文字だけの選択肢にラベルが無い`);
    if (new Set(q.c.map(([, t]) => t)).size !== 3 && !q.c.every(([, t]) => t === '')) bad(`${label(d)} 「${q.q}」: 選択肢のラベルが重複`);
  }
  const kids = [d.theme, d.intro, d.say, ...(d.qs ?? []).flatMap((q) => [q.q, q.e, ...q.c.map(([, t]) => t)])].join('');
  const kanji = kids.match(/[一-鿿ァ-ヺ]/g);
  if (kanji) bad(`${label(d)}: 子ども向けの文に漢字・カタカナ「${[...new Set(kanji)].join('')}」`);
}

console.log(`バージョン ${version} / ${DAYS.length}日分 ${label(DAYS[0])} 〜 ${label(DAYS.at(-1))} / イラスト ${Object.keys(IC).length}点`);
if (problems.length) { console.log(`問題 ${problems.length}件:`); problems.forEach((p) => console.log(' - ' + p)); process.exit(1); }
console.log('問題なし');
