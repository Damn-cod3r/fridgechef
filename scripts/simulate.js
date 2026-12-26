/** 500 random fridges, 6 days each, 2 dishes a day. Run: node scripts/simulate.js */
import { FOODS } from '../src/core/food.js';
import { greedyMeals, planMeals } from '../src/core/planner.js';
const rng = (n) => { let s = (Math.imul(n + 1, 0x9e3779b1) >>> 0) % 2147483646 + 1; const next = () => ((s = (s * 16807) % 2147483647) / 2147483647); for (let i = 0; i < 5; i++) next(); return next; };
const total = (x) => x.reduce((a, s) => a + s.portions, 0);
let bought = 0; const lost = { greedy: 0, planner: 0 }, none = { greedy: 0, planner: 0 };
for (let i = 0; i < 500; i++) {
  const r = rng(i), fridge = [...FOODS].sort(() => r() - 0.5).slice(0, 9).map((f) => ({ food: f.id, portions: 1 + Math.floor(r() * 2), days: Math.max(0, Math.floor(f.days * (0.4 + 0.6 * r())) - 1) }));
  bought += total(fridge);
  for (const [k, plan] of [['greedy', greedyMeals], ['planner', planMeals]]) { const w = total(plan(fridge, { days: 6, perDay: 2 }).wasted); lost[k] += w; if (!w) none[k]++; }
}
for (const k of ['greedy', 'planner']) console.log(k.padEnd(9), `spoiled ${(100 * lost[k] / bought).toFixed(1)}% of all portions, nothing spoiled in ${(none[k] / 5).toFixed(0)}% of fridges`);
