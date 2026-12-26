import '@fontsource/nunito-sans/400.css';
import '@fontsource/nunito-sans/600.css';
import '@fontsource/nunito-sans/800.css';
import './style.css';
import { ALLERGENS, FOODS, food } from './core/food.js';
import { planMeals } from './core/planner.js';
import { recognise } from './core/photo.js';

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const KEY = 'fridgechef-v1', DAY = 864e5;
const midnight = (t = Date.now()) => new Date(t).setHours(0, 0, 0, 0);
let s = { items: [], days: 5, perDay: 1, maxMinutes: 60, avoid: [] }, found = [];
try { s = { ...s, ...JSON.parse(localStorage.getItem(KEY)) }; } catch { /* first start */ }
s.items = s.items.filter((i) => food(i.food));

const daysLeft = (i) => Math.round((i.until - midnight()) / DAY);
const add = (id) => { const same = s.items.find((i) => i.food === id && daysLeft(i) === food(id).days); if (same) same.portions++; else s.items.push({ id: `${Date.now()}${Math.random()}`, food: id, portions: 1, until: midnight() + food(id).days * DAY }); };
const dayName = (d) => (d === 0 ? 'Today' : d === 1 ? 'Tomorrow' : new Date(midnight() + d * DAY + DAY / 2).toLocaleDateString([], { weekday: 'long' }));
const list = (a) => a.map((x) => food(x).name.replace(/ \(.*/, '').toLowerCase()).join(', ');

function drawFridge() {
  s.items.sort((a, b) => a.until - b.until);
  $('fridge').innerHTML = s.items.length ? s.items.map((i) => { const d = daysLeft(i); return `<div class="item"><b class="${d < 1 ? 'now' : d < 3 ? 'soon' : ''}">${esc(food(i.food).name)}${d < 0 ? '<br><span class="small">Past its date. Check it.</span>' : ''}</b>
    <div><label for="p${i.id}">Meals' worth</label><input id="p${i.id}" data-id="${i.id}" data-k="portions" type="number" min="1" max="20" value="${i.portions}"></div>
    <div><label for="d${i.id}">Days left</label><input id="d${i.id}" data-id="${i.id}" data-k="days" type="number" min="0" max="90" value="${Math.max(0, d)}"></div>
    <button data-gone="${i.id}" aria-label="Remove ${esc(food(i.food).name)}" style="padding:0">×</button></div>`; }).join('') + '<p class="soft small">Days left are only typical values. Trust your eyes and nose, and throw away food that smells or looks bad.</p>'
    : '<p class="soft">Nothing here yet. Add the vegetables you have.</p>';
}
function drawPlan() {
  const items = s.items.filter((i) => daysLeft(i) >= 0);
  if (!items.length) { $('plan').innerHTML = ''; return; }
  const p = planMeals(items.map((i) => ({ food: i.food, portions: i.portions, days: daysLeft(i) })), { days: s.days, perDay: s.perDay, avoid: s.avoid, maxMinutes: s.maxMinutes });
  const meals = p.meals.filter(Boolean);
  $('plan').innerHTML = `${meals.map((m, i) => `${i && meals[i - 1].day === m.day ? '' : `<h3 style="margin-top:18px">${dayName(m.day)}</h3>`}
    <details class="card"><summary><b>${esc(m.recipe.name)}</b> <span class="soft small">${m.recipe.minutes} min</span></summary>
    <p><b>Uses:</b> ${list([...Object.keys(m.recipe.needs), ...m.recipe.extra.filter((x) => !m.missing.includes(x))])}</p>${m.missing.length ? `<p><b>Better with:</b> ${list(m.missing)}</p>` : ''}
    <p><b>Also needed:</b> ${esc(m.recipe.pantry)}, oil, salt</p><ol>${m.recipe.steps.map((x) => `<li>${esc(x)}</li>`).join('')}</ol>
    ${m.recipe.contains.length ? `<p class="soft small">Contains ${m.recipe.contains.join(', ')}.</p>` : ''}<button data-cooked="${m.recipe.id}">I cooked this</button></details>`).join('')}
    ${meals.length < s.days * s.perDay ? `<p class="soft">${meals.length ? 'After that, there is not enough for another dish.' : 'No dish fits what you have.'} Add more vegetables or allow more time.</p>` : ''}
    ${p.wasted.length ? `<div class="card"><b class="now">May spoil before you use it</b><p>${esc(p.wasted.map((w) => `${food(w.food).name}, ${w.portions}`).join('; '))}</p><p class="soft small">Cook two dishes a day, share it, or cook and freeze it.</p></div>` : ''}`;
}
function drawAvoid() {
  $('avoid').innerHTML = [...ALLERGENS.map((a) => [a, a]), ['food:onion', 'onion'], ['food:potato', 'potato']].map(([k, t]) => `<button data-avoid="${k}" aria-pressed="${s.avoid.includes(k)}">${t}</button>`).join('');
}
function drawFound() { $('found').innerHTML = found.length ? `<p><b>Is this right?</b> Untick anything that is wrong.</p>${found.map((f) => `<label class="check"><input type="checkbox" checked value="${f.food}"> ${esc(food(f.food).name)}</label>`).join('')}<button class="main" id="addfound">Add these</button>` : ''; }
function change() { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { $('status').textContent = 'Could not save. Storage may be full.'; } drawFridge(); drawPlan(); }

$('pick').innerHTML = [...FOODS].sort((a, b) => a.name.localeCompare(b.name)).map((f) => `<option value="${f.id}">${esc(f.name)}</option>`).join('');
$('add').onclick = () => { add($('pick').value); change(); };
for (const k of ['days', 'perDay', 'maxMinutes']) { $(k).value = s[k]; $(k).onchange = (e) => { s[k] = Number(e.target.value); change(); }; }
$('avoid').onclick = (e) => { const k = e.target.dataset.avoid; if (!k) return; s.avoid = s.avoid.includes(k) ? s.avoid.filter((x) => x !== k) : [...s.avoid, k]; drawAvoid(); change(); };
$('fridge').addEventListener('change', (e) => {
  const i = s.items.find((x) => x.id === e.target.dataset.id), v = Math.round(Number(e.target.value)); if (!i) return;
  if (e.target.dataset.k === 'days') i.until = midnight() + Math.min(90, Math.max(0, v)) * DAY; else i.portions = Math.min(20, Math.max(1, v || 1));
  setTimeout(change);
});
$('fridge').addEventListener('click', (e) => { const id = e.target.dataset.gone; if (id) { s.items = s.items.filter((i) => i.id !== id); change(); } });
$('plan').addEventListener('click', (e) => {
  const id = e.target.dataset.cooked; if (!id) return;
  const items = s.items.filter((i) => daysLeft(i) >= 0), m = planMeals(items.map((i) => ({ food: i.food, portions: i.portions, days: daysLeft(i) })), { days: s.days, perDay: s.perDay, avoid: s.avoid, maxMinutes: s.maxMinutes }).meals.find((x) => x?.recipe.id === id);
  const used = [...Object.entries(m.recipe.needs), ...m.recipe.extra.filter((x) => !m.missing.includes(x)).map((x) => [x, 1])];
  for (const [f, n] of used) { let left = n; for (const i of s.items.filter((x) => x.food === f && daysLeft(x) >= 0).sort((a, b) => a.until - b.until)) { const t = Math.min(left, i.portions); i.portions -= t; left -= t; } }
  s.items = s.items.filter((i) => i.portions > 0); change();
});
$('photo').onchange = async (e) => {
  const file = e.target.files[0]; e.target.value = ''; if (!file) return;
  found = []; drawFound(); $('photo').disabled = true;
  try { found = await recognise(file, (m) => { $('status').textContent = m; }); $('status').textContent = found.length ? '' : 'I could not recognise any vegetable. Try a closer, brighter photo, or add them by hand.'; }
  catch (err) { console.error(err); $('status').textContent = 'The photo model could not start. Check your internet for the first use, or add vegetables by hand.'; }
  $('photo').disabled = false; drawFound();
};
$('found').addEventListener('click', (e) => { if (e.target.id !== 'addfound') return; for (const c of $('found').querySelectorAll('input:checked')) add(c.value); found = []; drawFound(); change(); });
drawAvoid(); change();
