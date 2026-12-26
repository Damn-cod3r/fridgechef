/**
 * Vegetables and how long they usually last in a fridge (potato and onion: in a
 * cool, dry place). These are rough days for fresh produce, not safety rules.
 * `photo` is the text the photo model compares a picture with.
 */
const v = (id, name, days, photo) => ({ id, name, days, photo: photo ?? `fresh ${name.toLowerCase()}` });
export const FOODS = [
  v('tomato', 'Tomato', 7, 'red tomatoes'), v('onion', 'Onion', 30, 'onions'), v('potato', 'Potato', 30, 'potatoes'),
  v('spinach', 'Spinach (palak)', 3, 'a bunch of spinach leaves'), v('methi', 'Fenugreek (methi)', 3, 'a bunch of fenugreek leaves'), v('coriander', 'Coriander leaves', 5, 'a bunch of coriander leaves'),
  v('okra', 'Okra (bhindi)', 4, 'okra pods, lady finger'), v('brinjal', 'Brinjal (baingan)', 5, 'purple eggplant'), v('cauliflower', 'Cauliflower (gobi)', 6, 'a cauliflower'),
  v('cabbage', 'Cabbage', 14, 'a green cabbage'), v('carrot', 'Carrot', 14, 'carrots'), v('beans', 'Green beans', 5, 'green beans'), v('peas', 'Green peas', 4, 'green peas'),
  v('capsicum', 'Capsicum', 7, 'green bell pepper'), v('cucumber', 'Cucumber', 6, 'cucumbers'), v('bottlegourd', 'Bottle gourd (lauki)', 7, 'a long bottle gourd'), v('bittergourd', 'Bitter gourd (karela)', 5, 'bitter gourd with bumpy skin'),
  v('ridgegourd', 'Ridge gourd (turai)', 4, 'ridge gourd'), v('drumstick', 'Drumstick', 5, 'long moringa drumstick pods'), v('radish', 'Radish (mooli)', 7, 'white radish'), v('beetroot', 'Beetroot', 14, 'beetroots'),
  v('pumpkin', 'Pumpkin, cut (kaddu)', 4, 'cut orange pumpkin'), v('mushroom', 'Mushroom', 4, 'white button mushrooms'), v('paneer', 'Paneer', 4, 'a block of paneer cheese'), v('curd', 'Curd', 5, 'a bowl of white yogurt'), v('egg', 'Eggs', 21, 'eggs'),
];
export const food = (id) => FOODS.find((f) => f.id === id);

/**
 * needs = portions of each main ingredient. One portion is what one family meal uses.
 * extra = helps the dish, but it can be skipped. contains = common allergens.
 */
const r = (id, name, minutes, needs, extra, pantry, steps, contains = []) => ({ id, name, minutes, needs, extra, pantry, steps, contains });
export const RECIPES = [
  r('palakpaneer', 'Palak paneer', 35, { spinach: 1, paneer: 1 }, ['onion', 'tomato'], 'garlic, cumin, garam masala', ['Boil the spinach for 2 minutes and grind it.', 'Fry cumin, garlic and onion. Add tomato and spices.', 'Add the spinach paste and cook for 5 minutes.', 'Add paneer cubes and heat through.'], ['milk']),
  r('dalpalak', 'Dal palak', 30, { spinach: 1 }, ['tomato', 'onion'], 'toor dal, turmeric, cumin, garlic', ['Pressure cook the dal with turmeric.', 'Fry cumin, garlic, onion and tomato.', 'Add chopped spinach and cook until soft.', 'Mix in the dal and simmer for 5 minutes.']),
  r('aloopalak', 'Aloo palak', 30, { spinach: 1, potato: 1 }, ['tomato'], 'cumin, garlic, chilli', ['Fry cumin and garlic, then potato cubes.', 'Cover and cook until the potato is soft.', 'Add chopped spinach and cook until dry.']),
  r('methithepla', 'Methi thepla', 35, { methi: 1 }, ['curd'], 'wheat flour, ajwain, turmeric, chilli', ['Mix chopped methi, flour, spices and a little oil.', 'Make a soft dough with water or curd.', 'Roll thin and roast with a little oil.'], ['wheat']),
  r('alomethi', 'Aloo methi', 25, { methi: 1, potato: 1 }, [], 'cumin, garlic, chilli', ['Fry cumin, garlic and potato cubes.', 'Cook covered until nearly soft.', 'Add methi and cook uncovered until dry.']),
  r('bhindi', 'Bhindi masala', 25, { okra: 1 }, ['onion', 'tomato'], 'cumin, coriander powder, amchur', ['Wash the okra, dry it fully, then slice it.', 'Fry in oil without a lid until it is not sticky.', 'Add fried onion, tomato and spices.']),
  r('vendakkai', 'Vendakkai kara kuzhambu', 35, { okra: 1, tomato: 1 }, ['onion'], 'tamarind, sambar powder, mustard seeds, curry leaves', ['Fry the okra until it is not sticky.', 'Fry mustard, curry leaves, onion and tomato.', 'Add tamarind water and sambar powder. Boil 10 minutes.', 'Add the okra and simmer until thick.'], ['mustard']),
  r('baingan', 'Baingan bharta', 35, { brinjal: 1, tomato: 1 }, ['onion', 'coriander'], 'garlic, green chilli, cumin', ['Roast the brinjal until the skin burns and the inside is soft.', 'Peel and mash it.', 'Fry cumin, garlic, onion and tomato.', 'Add the brinjal and cook for 5 minutes.']),
  r('ennai', 'Ennai kathirikai', 40, { brinjal: 1 }, ['onion', 'tomato'], 'peanuts, sesame, tamarind, sambar powder', ['Grind roasted peanuts, sesame and spices.', 'Slit small brinjals and fill them.', 'Fry gently, then simmer in tamarind water until soft.'], ['peanut', 'sesame']),
  r('alugobi', 'Aloo gobi', 30, { cauliflower: 1, potato: 1 }, ['tomato', 'coriander'], 'ginger, turmeric, cumin', ['Fry cumin and ginger.', 'Add potato, cauliflower, turmeric and salt.', 'Cover and cook on low heat until soft.']),
  r('gobimatar', 'Gobi matar', 30, { cauliflower: 1, peas: 1 }, ['tomato', 'onion'], 'ginger, coriander powder, garam masala', ['Fry ginger, onion and tomato with spices.', 'Add cauliflower and peas.', 'Cover and cook until soft.']),
  r('cabbageporiyal', 'Cabbage poriyal', 20, { cabbage: 1 }, ['carrot'], 'mustard seeds, urad dal, coconut, curry leaves', ['Fry mustard, urad dal and curry leaves.', 'Add chopped cabbage and salt. Cook covered.', 'Mix in grated coconut.'], ['mustard']),
  r('beansporiyal', 'Beans poriyal', 20, { beans: 1 }, ['carrot'], 'mustard seeds, urad dal, coconut', ['Steam or boil the chopped beans.', 'Fry mustard and urad dal, then add the beans.', 'Mix in grated coconut.'], ['mustard']),
  r('sambar', 'Vegetable sambar', 40, { drumstick: 1, tomato: 1 }, ['carrot', 'onion'], 'toor dal, tamarind, sambar powder, mustard seeds', ['Pressure cook the dal.', 'Boil the vegetables in tamarind water with sambar powder.', 'Add the dal and simmer.', 'Fry mustard and curry leaves and pour on top.'], ['mustard']),
  r('kurma', 'Vegetable kurma', 40, { carrot: 1, beans: 1, potato: 1 }, ['peas', 'onion'], 'coconut, cashew, fennel, green chilli', ['Grind coconut, cashew, fennel and chilli.', 'Boil the vegetables until just soft.', 'Add the paste and simmer for 5 minutes.'], ['nuts']),
  r('pulao', 'Vegetable pulao', 35, { carrot: 1, peas: 1 }, ['beans', 'onion', 'cauliflower'], 'rice, whole spices, ginger, garlic', ['Fry whole spices, ginger, garlic and vegetables.', 'Add washed rice and measured water.', 'Cook until the rice is done. Rest 5 minutes.']),
  r('matarpaneer', 'Matar paneer', 35, { peas: 1, paneer: 1, tomato: 1 }, ['onion'], 'ginger, garlic, garam masala', ['Cook and grind onion and tomato.', 'Fry the paste with spices until oil separates.', 'Add peas and water. Cook until soft.', 'Add the paneer.'], ['milk']),
  r('kadaipaneer', 'Kadai paneer', 30, { capsicum: 1, paneer: 1, tomato: 1 }, ['onion'], 'coriander seeds, dry red chilli, garlic', ['Roast and crush coriander seeds and chilli.', 'Fry garlic, onion, tomato and the spice mix.', 'Add capsicum, then paneer.'], ['milk']),
  r('capsicumbesan', 'Capsicum besan sabzi', 20, { capsicum: 1 }, ['onion'], 'gram flour, turmeric, cumin', ['Dry roast the gram flour until it smells nutty.', 'Fry cumin and capsicum.', 'Sprinkle in the flour and spices. Cook 3 minutes.']),
  r('raita', 'Cucumber raita', 10, { cucumber: 1, curd: 1 }, ['coriander'], 'roasted cumin powder', ['Grate the cucumber and squeeze out the water.', 'Mix with curd, salt and cumin.'], ['milk']),
  r('kachumber', 'Kachumber salad', 10, { cucumber: 1, tomato: 1 }, ['onion', 'coriander'], 'lemon, chilli powder', ['Chop everything small.', 'Mix with lemon, salt and chilli.']),
  r('laukichana', 'Lauki chana dal', 35, { bottlegourd: 1 }, ['tomato'], 'chana dal, cumin, turmeric', ['Soak the chana dal for 30 minutes.', 'Fry cumin and tomato. Add lauki and dal.', 'Pressure cook until soft.']),
  r('kootu', 'Bottle gourd kootu', 30, { bottlegourd: 1 }, [], 'moong dal, coconut, cumin, green chilli', ['Cook the moong dal and bottle gourd together.', 'Grind coconut, cumin and chilli. Add it.', 'Simmer for 3 minutes.']),
  r('karela', 'Karela fry', 30, { bittergourd: 1 }, ['onion'], 'turmeric, chilli, amchur', ['Slice thin, rub with salt, wait 15 minutes, squeeze.', 'Fry on low heat until crisp.', 'Add onion and spices.']),
  r('turai', 'Turai moong dal', 25, { ridgegourd: 1 }, ['tomato'], 'moong dal, cumin, turmeric', ['Fry cumin and tomato.', 'Add ridge gourd, soaked moong dal and a little water.', 'Cover and cook until soft.']),
  r('moolisambar', 'Radish sambar', 35, { radish: 1 }, ['tomato', 'onion'], 'toor dal, tamarind, sambar powder, mustard seeds', ['Pressure cook the dal.', 'Boil radish in tamarind water with sambar powder.', 'Add the dal and simmer.'], ['mustard']),
  r('beetporiyal', 'Beetroot poriyal', 25, { beetroot: 1 }, [], 'mustard seeds, coconut, curry leaves', ['Fry mustard and curry leaves.', 'Add grated beetroot and cook covered.', 'Mix in coconut.'], ['mustard']),
  r('kaddu', 'Kaddu sabzi', 25, { pumpkin: 1 }, [], 'fenugreek seeds, amchur, jaggery', ['Fry the fenugreek seeds.', 'Add pumpkin cubes, salt and spices.', 'Cover and cook until soft. Add amchur and jaggery.']),
  r('mushroommasala', 'Mushroom masala', 25, { mushroom: 1, tomato: 1 }, ['onion', 'capsicum'], 'ginger, garlic, garam masala', ['Fry onion, ginger, garlic and tomato.', 'Add spices and cook until oil separates.', 'Add mushrooms and cook for 8 minutes.']),
  r('eggcurry', 'Egg curry', 30, { egg: 1, tomato: 1 }, ['onion', 'coriander'], 'ginger, garlic, garam masala', ['Boil and peel the eggs.', 'Cook onion, tomato and spices into a thick sauce.', 'Add water and eggs. Simmer 5 minutes.'], ['egg']),
  r('eggbhurji', 'Egg bhurji', 15, { egg: 1 }, ['onion', 'tomato', 'capsicum'], 'green chilli, turmeric', ['Fry onion, chilli and tomato.', 'Add beaten eggs and stir until cooked.'], ['egg']),
  r('jeeraaloo', 'Jeera aloo', 20, { potato: 1 }, ['coriander'], 'cumin, chilli, amchur', ['Boil and cube the potato.', 'Fry plenty of cumin, then the potato and spices.']),
  r('tomatorasam', 'Tomato rasam', 20, { tomato: 1 }, ['coriander'], 'tamarind, rasam powder, garlic, mustard seeds', ['Boil crushed tomato, tamarind and rasam powder.', 'Add water and heat until it foams.', 'Fry mustard and garlic and pour on top.'], ['mustard']),
  r('morkuzhambu', 'Mor kuzhambu', 25, { curd: 1 }, ['okra', 'pumpkin'], 'coconut, green chilli, cumin, mustard seeds', ['Grind coconut, chilli and cumin.', 'Mix into beaten curd.', 'Heat gently without boiling. Pour fried mustard on top.'], ['milk', 'mustard']),
];
export const ALLERGENS = ['milk', 'egg', 'nuts', 'peanut', 'sesame', 'mustard', 'wheat'];
