import { RECIPES } from './food.js';

/** fridge = [{food, portions, days}] where days = days left (0 = use today) */
const URGENT = (days) => 1 / (days + 1);
const WIDTH = 80; // how many half-finished plans are kept at each step

export const allowed = (recipe, avoid = []) => !recipe.contains.some((c) => avoid.includes(c))
  && ![...Object.keys(recipe.needs), ...recipe.extra].some((i) => avoid.includes(`food:${i}`));

/** Take `n` portions of a food that is still good on `day`, oldest first. */
function take(stock, food, n, day) {
  let left = n;
  const next = stock.map((s) => {
    if (s.food !== food || s.days < day || !left) return s;
    const used = Math.min(left, s.portions); left -= used;
    return { ...s, portions: s.portions - used };
  });
  return left ? null : next;
}
const sorted = (fridge) => fridge.filter((f) => f.portions > 0).map((f) => ({ ...f })).sort((a, b) => a.days - b.days);

function cook(stock, recipe, day) {
  let next = stock;
  for (const [f, n] of Object.entries(recipe.needs)) { next = take(next, f, n, day); if (!next) return null; }
  const missing = [];
  for (const f of recipe.extra) { const t = take(next, f, 1, day); if (t) next = t; else missing.push(f); }
  return { stock: next, missing };
}
/** Portions that spoil inside the plan. This is what the planner tries to avoid. */
export const spoiled = (stock, days) => stock.filter((s) => s.days < days - 1 && s.portions > 0).reduce((a, s) => a + s.portions, 0);

/**
 * Beam search: build the plan day by day and keep the best 80 partial plans.
 * Looking ahead matters: the dish that uses most today can leave spinach to rot tomorrow.
 */
export function planMeals(fridge, { days = 5, perDay = 1, avoid = [], maxMinutes = 60, recipes = RECIPES } = {}) {
  const usable = recipes.filter((r) => r.minutes <= maxMinutes && allowed(r, avoid));
  let beam = [{ stock: sorted(fridge), meals: [], score: 0 }];
  for (let slot = 0; slot < days * perDay; slot++) {
    const day = Math.floor(slot / perDay), dayEnds = slot % perDay === perDay - 1;
    const next = [];
    for (const plan of beam) {
      let any = false;
      for (const recipe of usable) {
        if (plan.meals.some((m) => m?.recipe.id === recipe.id)) continue; // no dish twice
        const c = cook(plan.stock, recipe, day);
        if (!c) continue;
        any = true;
        let gain = 0;
        plan.stock.forEach((s, i) => { gain += (s.portions - c.stock[i].portions) * (1 + 6 * URGENT(s.days)) * (1 - 0.05 * slot); }); // sooner is fresher
        next.push({ stock: c.stock, meals: [...plan.meals, { day, recipe, missing: c.missing }], score: plan.score + gain - 0.4 * c.missing.length });
      }
      if (!any) next.push({ ...plan, meals: [...plan.meals, null], score: plan.score - 5 });
    }
    const lost = (p) => p.stock.filter((s) => s.days < day + (dayEnds ? 1 : 0) && s.portions > 0).reduce((a, s) => a + s.portions, 0);
    next.sort((a, b) => b.score - 12 * lost(b) - (a.score - 12 * lost(a)));
    const seen = new Set(); // same dishes in another order leave the same fridge
    beam = next.filter((p) => { const k = p.meals.map((m) => m?.recipe.id).sort().join(); return seen.has(k) ? false : seen.add(k); }).slice(0, WIDTH);
  }
  const best = beam.reduce((a, b) => { const x = spoiled(a.stock, days) - spoiled(b.stock, days); return x > 0 || (x === 0 && b.score > a.score) ? b : a; });
  return { meals: best.meals, wasted: best.stock.filter((s) => s.days < days - 1 && s.portions > 0), left: best.stock.filter((s) => s.days >= days - 1 && s.portions > 0) };
}

/** Simple rule used by many recipe apps: each day, the dish that uses the most of what you have. */
export function greedyMeals(fridge, { days = 5, perDay = 1, recipes = RECIPES } = {}) {
  let stock = sorted(fridge); const meals = [];
  for (let slot = 0; slot < days * perDay; slot++) {
    const day = Math.floor(slot / perDay);
    let best = null;
    for (const recipe of recipes) {
      if (meals.some((m) => m?.recipe.id === recipe.id)) continue;
      const c = cook(stock, recipe, day); if (!c) continue;
      const used = stock.reduce((a, s, i) => a + s.portions - c.stock[i].portions, 0);
      if (!best || used > best.used) best = { used, c, recipe };
    }
    meals.push(best && { day, recipe: best.recipe }); if (best) stock = best.c.stock;
  }
  return { meals, wasted: stock.filter((s) => s.days < days - 1 && s.portions > 0) };
}
