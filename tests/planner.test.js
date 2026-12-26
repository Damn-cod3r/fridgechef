import { describe, expect, it } from 'vitest';
import { ALLERGENS, FOODS, RECIPES, food } from '../src/core/food.js';
import { allowed, greedyMeals, planMeals } from '../src/core/planner.js';
import { merge } from '../src/core/photo.js';

const f = (id, portions, days) => ({ food: id, portions, days });
const ids = (p) => p.meals.map((m) => m?.recipe.id ?? null);

describe('data', () => {
  it('is consistent', () => {
    expect(new Set(RECIPES.map((r) => r.id)).size).toBe(RECIPES.length);
    for (const r of RECIPES) { for (const x of [...Object.keys(r.needs), ...r.extra]) expect(food(x), `${r.id}: ${x}`).toBeTruthy(); r.contains.forEach((c) => expect(ALLERGENS).toContain(c)); expect(r.steps.length).toBeGreaterThan(1); }
    for (const x of FOODS) expect(RECIPES.some((r) => r.needs[x.id] || r.extra.includes(x.id)), x.id).toBe(true);
  });
  it('labels allergens', () => {
    for (const r of RECIPES) {
      const all = [...Object.keys(r.needs), ...r.extra], text = r.pantry;
      if (all.includes('paneer') || all.includes('curd')) if (r.needs.paneer || r.needs.curd) expect(r.contains, r.id).toContain('milk');
      if (r.needs.egg) expect(r.contains).toContain('egg');
      for (const [w, a] of [['peanut', 'peanut'], ['cashew', 'nuts'], ['sesame', 'sesame'], ['mustard', 'mustard'], ['wheat', 'wheat']]) if (text.includes(w)) expect(r.contains, r.id).toContain(a);
    }
  });
});

describe('planner', () => {
  it('cooks what spoils first', () => expect(ids(planMeals([f('cabbage', 1, 12), f('spinach', 1, 0)], { days: 2 }))).toEqual(['dalpalak', 'cabbageporiyal']));
  it('uses the shortest-lived food first even when there is time', () => {
    const p = planMeals([f('cabbage', 1, 13), f('spinach', 1, 3), f('okra', 1, 4)], { days: 5 });
    expect(ids(p).slice(0, 3)).toEqual(['dalpalak', 'bhindi', 'cabbageporiyal']);
  });
  it('never uses food after its last day', () => {
    const p = planMeals([f('spinach', 3, 1), f('beetroot', 1, 9)], { days: 4 });
    p.meals.forEach((m) => { if (m?.recipe.needs.spinach) expect(m.day).toBeLessThanOrEqual(1); });
    expect(p.wasted).toEqual([f('spinach', 2, 1)]); // only one dish needs spinach alone
  });
  it('does not repeat a dish, and leaves a gap when nothing is possible', () => expect(ids(planMeals([f('beetroot', 3, 9)], { days: 2 }))).toEqual(['beetporiyal', null]));
  it('respects allergies and foods to avoid', () => {
    const all = FOODS.map((x) => f(x.id, 2, 5));
    const meals = planMeals(all, { days: 5, perDay: 2, avoid: ['milk', 'nuts', 'food:onion'] }).meals; expect(meals.filter(Boolean)).toHaveLength(10);
    for (const m of meals) { expect(m.recipe.contains).not.toContain('milk'); expect(m.recipe.extra).not.toContain('onion'); }
    expect(allowed(RECIPES.find((r) => r.id === 'kurma'), ['nuts'])).toBe(false);
  });
  it('wastes no more than the simple rule', () => {
    const fridge = [f('spinach', 1, 1), f('potato', 2, 20), f('methi', 1, 1), f('peas', 1, 2), f('carrot', 1, 9), f('tomato', 2, 5)];
    expect(planMeals(fridge, { days: 5 }).wasted.length).toBeLessThanOrEqual(greedyMeals(fridge, { days: 5 }).wasted.length);
    expect(planMeals(fridge, { days: 5 }).wasted).toEqual([]);
  });
  it('does not change the fridge it is given', () => { const x = [f('spinach', 1, 1)]; planMeals(x); expect(x).toEqual([f('spinach', 1, 1)]); });
});

describe('photo results', () => {
  it('keeps the best score of each food from all parts of the picture', () => {
    const l = (id) => food(id).photo;
    expect(merge([[{ label: l('tomato'), score: 0.9 }, { label: l('okra'), score: 0.05 }], [{ label: l('tomato'), score: 0.4 }, { label: l('okra'), score: 0.5 }], [{ label: 'something that is not food', score: 0.99 }]])).toEqual([{ food: 'tomato', score: 0.9 }, { food: 'okra', score: 0.5 }]);
  });
});
