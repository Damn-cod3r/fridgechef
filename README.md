# FridgeChef

FridgeChef plans Indian meals for the next few days, so that the vegetables that spoil first are cooked first. Spinach lasts about 3 days and cabbage about 2 weeks, so it cooks the spinach today.

<img src="docs/screenshots/plan.png" alt="FridgeChef plan for the coming days" width="320">

## What it does

- Add vegetables from a list, or take a photo (see below)
- Plans 2 to 7 days, with 1 or 2 dishes a day, and never repeats a dish
- Looks ahead: it chooses today's dish so that less spoils later
- 34 home-style dishes with short steps
- Leaves out milk, egg, nuts, peanut, sesame, mustard, wheat, onion or potato if you ask
- Updates your list when you tap **I cooked this**

## Photo feature: experimental

The photo is compared with vegetable names by a model called CLIP, which runs on your phone. The photo is not uploaded. The model (about 150 MB) is downloaded once from Hugging Face.

**This part has not been tested with real photos yet.** Expect mistakes with similar vegetables, such as spinach and fenugreek. The app always asks you to confirm before it adds anything.

## Run it

You need Node.js 22 or newer.

```bash
npm install
npm run dev
npm test
node scripts/simulate.js
```

## Install on Android

Every push builds an APK with GitHub Actions. Open **Actions**, choose the latest successful run, download **FridgeChef-debug-apk**, unzip it, and open `app-debug.apk` on your phone.

## Food safety

The days are only typical values for fresh vegetables. Trust your eyes and nose, and throw away food that smells or looks bad. If you have a serious allergy, check every packet and spice mix yourself. For example, asafoetida (hing) often contains wheat.

## How it works

See [docs/ALGORITHM.md](docs/ALGORITHM.md).

## Similar apps

Many apps suggest recipes from a fridge photo, and [FridgeSmart AI](https://www.producthunt.com/products/fridgesmart-ai) focuses on Indian recipes. FridgeChef works without an account or a paid AI service, plans several days together, and its planner is open for you to read.
