# How FridgeChef plans

## The problem

You have several vegetables. Each has a number of portions and days left. Each dish uses some of them. Which dish should you cook on which day, so that the least food spoils?

Choosing the dish that uses the most food **today** is not always right. It can leave another vegetable to rot tomorrow.

## Beam search

1. Start with your fridge.
2. For each meal, try every dish that is possible with the food that is still good.
3. Score each partial plan:
   - more points for using food, and extra points for food with few days left
   - a small bonus for using it sooner, because fresher is better
   - minus 12 for every portion that has spoiled
   - minus 0.4 for each missing extra ingredient
4. Keep the best 80 partial plans and continue with the next meal.
5. At the end, take the plan with the least spoiled food.

This is not guaranteed to find the perfect plan, but it is fast enough for a phone.

## Simulation

500 random fridges with 9 kinds of food each, 6 days, 2 dishes a day:

| Rule | Portions spoiled |
|---|---|
| Cook what uses the most today | 33.6% |
| FridgeChef | 28.2% |

These fridges hold more fast-spoiling food than two dishes a day can use, so some waste is unavoidable. The fridges are invented and the days left are typical values, so this is not a measurement of real homes.
