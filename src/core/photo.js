import { FOODS } from './food.js';

const NOTHING = ['an empty fridge shelf', 'a kitchen table', 'something that is not food', 'a plastic box'];
export const LABELS = [...FOODS.map((f) => f.photo), ...NOTHING];
const SURE = 0.3;

/** Best score of each food over all parts of the picture. */
export function merge(results, min = SURE) {
  const best = {};
  for (const r of results) { const top = r.filter((x) => x.score >= min); for (const { label, score } of top) { const f = FOODS.find((x) => x.photo === label); if (f) best[f.id] = Math.max(best[f.id] ?? 0, score); } }
  return Object.entries(best).map(([food, score]) => ({ food, score })).sort((a, b) => b.score - a.score);
}

/** The whole picture plus 3 x 3 overlapping parts, because one photo shows many vegetables. */
export function parts(w, h) {
  const out = [[0, 0, w, h]], a = w / 2, b = h / 2;
  for (const y of [0, 0.5, 1]) for (const x of [0, 0.5, 1]) out.push([x * (w - a), y * (h - b), a, b]);
  return out.map((p) => p.map(Math.round));
}

let model = null;
/** Runs CLIP on the phone. The photo is not uploaded; only the model is downloaded, once. */
export async function recognise(file, progress = () => {}) {
  if (!model) {
    model = import('@huggingface/transformers').then(({ pipeline }) => pipeline('zero-shot-image-classification', 'Xenova/clip-vit-base-patch32', { dtype: 'q8', progress_callback: (p) => { if (p.status === 'progress' && p.total > 1e6) progress(`Downloading the photo model, ${Math.round(p.progress)}%`); } }));
    model.catch(() => { model = null; });
  }
  const run = await model;
  const image = await createImageBitmap(file, { imageOrientation: 'from-image' });
  const results = [], list = parts(image.width, image.height);
  for (const [i, [x, y, w, h]] of list.entries()) {
    progress(`Looking at the photo, ${i + 1} of ${list.length}`);
    const c = document.createElement('canvas'); c.width = c.height = 224;
    c.getContext('2d').drawImage(image, x, y, w, h, 0, 0, 224, 224);
    results.push(await run(c.toDataURL('image/jpeg', 0.92), LABELS, { hypothesis_template: 'a photo of {}' }));
  }
  image.close();
  return merge(results);
}
