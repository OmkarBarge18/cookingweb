import type { Recipe } from '../types';

export const RECIPES: Recipe[] = [
  {
    id: 'rosemary-focaccia',
    title: 'Rosemary Focaccia',
    cuisine: 'Italian',
    difficulty: 'Intermediate',
    sourceBook: 'Basics with Babish',
    author: 'Andrew Rea',
    summary:
      'High-hydration sheet-pan bread with a crisp olive-oil bottom crust, blistered surface, flaky sea salt, and an open chewy crumb after an overnight cold ferment.',
    prepMinutes: 30,
    cookMinutes: 30,
    totalMinutes: 900,
    servings: 12,
    image: '/images/focaccia.jpg',
    imageAlt: 'Golden blistered rosemary focaccia bread with flaky sea salt being torn open by hand',
    featured: true,
    dietary: ['Vegetarian', 'Vegan', 'Dairy-Free'],
    tags: ['Bread', 'Overnight Ferment', 'Sheet Pan', 'High Hydration'],
    equipment: [
      'Stand mixer with dough hook',
      'Large oiled mixing bowl',
      '18x13-inch rimmed baking sheet',
      'Digital kitchen scale',
      'Wire cooling rack',
    ],
    targetTemp: '450°F (230°C) oven',
    balance: { salt: 78, fat: 84, acid: 18, heat: 72 },
    ingredients: [
      { name: 'Bread flour', amount: 6.75, unit: 'cups', metricAmount: 850, metricUnit: 'g', pantryKey: 'flour' },
      { name: 'Room-temperature water', amount: 2.85, unit: 'cups', metricAmount: 680, metricUnit: 'ml', pantryKey: 'water' },
      { name: 'Active dry yeast', amount: 2.25, unit: 'tsp', metricAmount: 7, metricUnit: 'g', pantryKey: 'yeast' },
      { name: 'Kosher salt', amount: 2, unit: 'tbsp', metricAmount: 18, metricUnit: 'g', pantryKey: 'salt' },
      { name: 'Light olive oil, for pan and dough', amount: 0.5, unit: 'cup', metricAmount: 120, metricUnit: 'ml', pantryKey: 'olive oil' },
      { name: 'Fresh rosemary sprigs, stripped', amount: 2, unit: 'sprigs', metricAmount: 2, metricUnit: 'sprigs', pantryKey: 'rosemary' },
      { name: 'Flaky sea salt, for finishing', amount: 1.5, unit: 'tsp', metricAmount: 6, metricUnit: 'g', pantryKey: 'salt' },
    ],
    steps: [
      {
        title: 'Mix to full hydration',
        instruction:
          'In a stand mixer fitted with the dough hook, combine the bread flour, room-temperature water, active dry yeast, and kosher salt. Mix on medium speed until fully combined and cohesive, about 5 minutes.',
        timerSeconds: 300,
        timerLabel: 'Mix focaccia dough',
      },
      {
        title: 'First room-temp rise',
        instruction:
          'Generously coat a large bowl with olive oil, transfer the sticky dough in, cover tightly, and let it rest at room temperature for about 2 hours until visibly puffed.',
        timerSeconds: 7200,
        timerLabel: 'First focaccia rise',
      },
      {
        title: 'Stretch, fold, and pan',
        instruction:
          'Use a rubber spatula to fold the dough toward the center. Coat an 18x13-inch rimmed sheet with olive oil, turn the dough onto it, fold onto itself a few times, and coax toward the corners. If it springs back, oil lightly, cover, and rest 15 minutes before stretching again.',
        timerSeconds: 900,
        timerLabel: 'Dough relaxation rest',
      },
      {
        title: 'Cold ferment overnight',
        instruction:
          'Drizzle olive oil over the filled sheet, wrap tightly, and refrigerate for about 12 hours to develop complex flavor and surface blistering.',
      },
      {
        title: 'Final proof and dimple',
        instruction:
          'Oil the top, cover, and rest at room temperature for 1 hour. Uncover and dimple firmly across the whole surface with oiled fingertips, pushing dough back into the corners. Preheat oven to 450°F (230°C).',
        timerSeconds: 3600,
        timerLabel: 'Final focaccia proof',
        tempHint: '450°F / 230°C',
      },
      {
        title: 'Bake until crisp and blistered',
        instruction:
          'Drizzle generously with olive oil, scatter rosemary leaves and flaky sea salt across the dimples, and bake for about 30 minutes until golden all over and crisp at the edges. Cool on a wire rack before slicing.',
        timerSeconds: 1800,
        timerLabel: 'Bake focaccia',
        tempHint: '450°F / 230°C',
      },
    ],
    troubleshooting: [
      {
        issue: 'Dough did not rise during proofing',
        fix: 'Your kitchen may be under 75°F or your yeast may be inactive. Test 1 tsp yeast in warm (110°F) water; if it does not foam, replace the yeast and double proofing time.',
      },
      {
        issue: 'Flat crust or weak browning',
        fix: 'Verify oven temperature with an independent oven thermometer. Pale crusts also indicate the cold ferment was cut too short.',
      },
      {
        issue: 'Tight or dense crumb',
        fix: 'Either under-hydrated dough or insufficient gluten development. Weigh flour in grams (850g) and add an extra lift-and-fold round.',
      },
      {
        issue: 'Focaccia stuck to the pan',
        fix: 'Too little olive oil on the rimmed sheet. The bottom layer should generously coat the metal so the base fries lightly while baking.',
      },
    ],
    scienceNote:
      'At 80% hydration (680ml water to 850g bread flour), steam expands aggressively during the first ten minutes at 450°F, producing an airy open crumb while olive oil conducts heat into the bottom crust.',
    pairingSuggestion: 'Serve torn beside Marcella Hazan tomato sauce, burrata, or as toasted dippers for Spicy Honey Shakshuka.',
  },
  {
    id: 'tomato-onion-butter',
    title: 'Tomato Sauce with Onion & Butter',
    cuisine: 'Italian',
    difficulty: 'Beginner',
    sourceBook: 'Essentials of Classic Italian Cooking',
    author: 'Marcella Hazan',
    summary:
      'Three core ingredients plus salt simmered slowly uncovered until the butter floats free, yielding a remarkably sweet, velvety tomato sauce.',
    prepMinutes: 5,
    cookMinutes: 45,
    totalMinutes: 50,
    servings: 6,
    image: '/images/pasta-dough.jpg',
    imageAlt: 'Cook holding fresh golden handmade pasta dough ball ready for classic Italian tomato sauce',
    dietary: ['Vegetarian', 'Gluten-Free'],
    tags: ['Sauce', 'Weeknight', 'Minimalist', 'Italian Classic'],
    equipment: ['Heavy-bottomed nonreactive saucepan', 'Wooden spoon'],
    targetTemp: 'Gentle lazy simmer',
    balance: { salt: 68, fat: 74, acid: 66, heat: 40 },
    ingredients: [
      { name: 'Canned Italian plum tomatoes, crushed with juices', amount: 2, unit: 'cups', metricAmount: 480, metricUnit: 'g', pantryKey: 'tomatoes' },
      { name: 'Unsalted butter', amount: 5, unit: 'tbsp', metricAmount: 70, metricUnit: 'g', pantryKey: 'butter' },
      { name: 'Medium yellow onion, peeled and halved', amount: 1, unit: 'whole', metricAmount: 1, metricUnit: 'whole', pantryKey: 'onion' },
      { name: 'Kosher salt, to taste', amount: 1, unit: 'tsp', metricAmount: 5, metricUnit: 'g', pantryKey: 'salt' },
      { name: 'Spaghetti, penne, or potato gnocchi', amount: 1.25, unit: 'lb', metricAmount: 560, metricUnit: 'g', pantryKey: 'pasta' },
      { name: 'Parmigiano-Reggiano, freshly grated', amount: 0.75, unit: 'cup', metricAmount: 75, metricUnit: 'g', pantryKey: 'parmesan' },
    ],
    steps: [
      {
        title: 'Combine everything cold',
        instruction:
          'Place the tomatoes with their juices, the butter, the halved onion, and salt into a nonreactive saucepan. There is no preliminary sautéing step.',
      },
      {
        title: 'Slow uncovered simmer',
        instruction:
          'Bring to a very gentle, steady simmer uncovered and cook for 45 minutes. Stir periodically, crushing large tomato pieces against the pan side with the back of a wooden spoon.',
        timerSeconds: 2700,
        timerLabel: 'Simmer tomato sauce',
      },
      {
        title: 'Check the emulsion break',
        instruction:
          'The sauce is ready when the sweet butter separates slightly and floats free around the edges. Taste and correct salt levels.',
      },
      {
        title: 'Discard onion and toss',
        instruction:
          'Remove and discard the onion halves before tossing hot sauce with drained pasta or potato gnocchi. Serve with grated Parmigiano-Reggiano at the table.',
      },
    ],
    troubleshooting: [
      {
        issue: 'Sauce tastes harsh or sharply acidic',
        fix: 'It was simmered too fast or cut short. Slow evaporation concentrates natural tomato sugars and rounds acidity.',
      },
      {
        issue: 'Metallic aftertaste',
        fix: 'Use stainless steel or enameled cookware rather than raw aluminum or unseasoned cast iron when simmering tomatoes.',
      },
    ],
    scienceNote:
      'Cutting the onion in half instead of dicing lets sweet aromatic sulfur compounds infuse the sauce gently without introducing sharp bite or gritty texture.',
    pairingSuggestion: 'Classic over potato gnocchi, rigatoni, or spaghetti with generous grated Parmigiano-Reggiano.',
  },
  {
    id: 'southern-cornbread',
    title: 'Southern-Style Cast-Iron Cornbread',
    cuisine: 'American',
    difficulty: 'Beginner',
    sourceBook: 'Basics with Babish',
    author: 'Andrew Rea',
    summary:
      'Crisp-edged skillet cornbread with a golden tender crumb, baked hot in seasoned cast iron for immediate contrast between crust and interior.',
    prepMinutes: 12,
    cookMinutes: 25,
    totalMinutes: 37,
    servings: 8,
    image: '/images/cornbread.jpg',
    imageAlt: 'Golden wedge-sliced Southern cornbread baked in a dark cast-iron skillet',
    dietary: ['Vegetarian'],
    tags: ['Skillet', 'Quick Bread', 'Side Dish', 'Comfort'],
    equipment: ['10-inch cast-iron skillet', 'Mixing bowls', 'Whisk', 'Wire rack'],
    targetTemp: '400°F (205°C) oven',
    balance: { salt: 65, fat: 72, acid: 38, heat: 68 },
    ingredients: [
      { name: 'Yellow cornmeal', amount: 1.5, unit: 'cups', metricAmount: 210, metricUnit: 'g', pantryKey: 'cornmeal' },
      { name: 'All-purpose flour', amount: 0.75, unit: 'cup', metricAmount: 95, metricUnit: 'g', pantryKey: 'flour' },
      { name: 'Baking powder', amount: 2, unit: 'tsp', metricAmount: 8, metricUnit: 'g', pantryKey: 'baking powder' },
      { name: 'Kosher salt', amount: 1, unit: 'tsp', metricAmount: 5, metricUnit: 'g', pantryKey: 'salt' },
      { name: 'Buttermilk', amount: 1.25, unit: 'cups', metricAmount: 300, metricUnit: 'ml', pantryKey: 'buttermilk' },
      { name: 'Large eggs', amount: 2, unit: 'whole', metricAmount: 2, metricUnit: 'whole', pantryKey: 'eggs' },
      { name: 'Unsalted butter, melted', amount: 4, unit: 'tbsp', metricAmount: 56, metricUnit: 'g', pantryKey: 'butter' },
    ],
    steps: [
      {
        title: 'Preheat skillet inside oven',
        instruction:
          'Set a 10-inch cast-iron skillet inside the oven and preheat to 400°F (205°C) so the batter hits scorching metal and forms an instant crust.',
        tempHint: '400°F / 205°C',
      },
      {
        title: 'Whisk dry and wet separately',
        instruction:
          'Combine cornmeal, flour, baking powder, and salt in one bowl. Whisk buttermilk, eggs, and half the melted butter in another.',
      },
      {
        title: 'Fold just until combined',
        instruction:
          'Pour wet into dry and stir gently with a spatula until no dry flour pockets remain. Do not overmix or the crumb turns tough.',
      },
      {
        title: 'Sizzle and bake',
        instruction:
          'Swirl remaining butter into the screaming-hot skillet, pour batter directly in, and bake 22 to 25 minutes until deeply golden and a toothpick emerges clean.',
        timerSeconds: 1440,
        timerLabel: 'Bake skillet cornbread',
        tempHint: '400°F / 205°C',
      },
    ],
    troubleshooting: [
      {
        issue: 'Bottom crust is soft instead of crisp',
        fix: 'The cast-iron skillet was not preheated long enough. Give it at least 15 minutes at 400°F before adding butter and batter.',
      },
      {
        issue: 'Dry, chalky texture',
        fix: 'Check oven calibration and avoid baking past 25 minutes. Buttermilk acidity softens cornmeal starches during mixing.',
      },
    ],
    scienceNote:
      'Thermal mass in preheated cast iron conducts rapid radiant heat into the wet batter, creating a Maillard-browned exterior shell before moisture escapes.',
    pairingSuggestion: 'Pairs naturally with ember-seared steak, smoky barbecue, or warm honey butter.',
  },
  {
    id: 'charred-roti',
    title: 'Charred Whole-Wheat Roti',
    cuisine: 'Indian',
    difficulty: 'Beginner',
    sourceBook: 'Basics with Babish',
    author: 'Andrew Rea',
    summary:
      'Supple whole-wheat flatbread rolled thin and blistered on a hot dry skillet, brushed warm with melted butter or ghee.',
    prepMinutes: 35,
    cookMinutes: 15,
    totalMinutes: 50,
    servings: 8,
    image: '/images/roti.jpg',
    imageAlt: 'Stack of blistered charred whole-wheat roti flatbreads on a white ceramic plate',
    dietary: ['Vegetarian', 'Vegan'],
    tags: ['Flatbread', 'Stovetop', 'Weeknight', 'No Yeast'],
    equipment: ['Cast-iron skillet or tawa', 'Rolling pin', 'Clean kitchen towel', 'Pastry brush'],
    targetTemp: 'Medium-high dry skillet',
    balance: { salt: 48, fat: 45, acid: 10, heat: 70 },
    ingredients: [
      { name: 'Whole-wheat flour (atta or standard)', amount: 2, unit: 'cups', metricAmount: 240, metricUnit: 'g', pantryKey: 'flour' },
      { name: 'Warm water', amount: 0.8, unit: 'cup', metricAmount: 190, metricUnit: 'ml', pantryKey: 'water' },
      { name: 'Fine sea salt', amount: 0.75, unit: 'tsp', metricAmount: 4, metricUnit: 'g', pantryKey: 'salt' },
      { name: 'Ghee or neutral oil, for brushing', amount: 2, unit: 'tbsp', metricAmount: 28, metricUnit: 'g', pantryKey: 'butter' },
    ],
    steps: [
      {
        title: 'Knead a supple dough',
        instruction:
          'Combine flour and salt, stream in warm water gradually, and knead 6 to 8 minutes until smooth and bouncy without sticking to your palms.',
        timerSeconds: 420,
        timerLabel: 'Knead roti dough',
      },
      {
        title: 'Rest for gluten relaxation',
        instruction:
          'Cover tightly with a damp towel and rest for 25 minutes. Resting hydrates bran flecks and prevents cracking when rolled thin.',
        timerSeconds: 1500,
        timerLabel: 'Rest roti dough',
      },
      {
        title: 'Roll into even discs',
        instruction:
          'Divide into 8 balls. Dust lightly with flour and roll into thin 7-inch circles, rotating often so thickness stays uniform edge to edge.',
      },
      {
        title: 'Blister on dry heat',
        instruction:
          'Cook each disc on a hot dry skillet for 45 seconds until tiny bubbles rise, flip, press lightly with a folded towel to encourage puffing, and finish until leopard-spotted. Brush lightly with ghee.',
        timerSeconds: 90,
        timerLabel: 'Cook roti round',
      },
    ],
    troubleshooting: [
      {
        issue: 'Roti turns stiff like a cracker',
        fix: 'Skillet temperature is too low, drying the dough out slowly instead of flashing steam inside. Increase heat to medium-high.',
      },
      {
        issue: 'Discs refuse to puff',
        fix: 'Edges rolled thicker than the center or dough was under-rested. Keep thickness uniform and press gently along the rim with a towel.',
      },
    ],
    scienceNote:
      'Moisture trapped between thin gluten sheets flashes into steam above 212°F (100°C), ballooning the flatbread apart into two delicate layers.',
    pairingSuggestion: 'Serve hot alongside spiced tomato dishes, Mapo Tofu, or simple dal and cucumber yogurt.',
  },
  {
    id: 'spicy-honey-shakshuka',
    title: 'Spicy Honey Shakshuka',
    cuisine: 'Middle Eastern',
    difficulty: 'Intermediate',
    sourceBook: 'Basics with Babish',
    author: 'Andrew Rea',
    summary:
      'Eggs gently poached inside a bright, chili-warmed tomato sauce finished with herbs, crumbled feta, and a light drizzle of honey.',
    prepMinutes: 15,
    cookMinutes: 25,
    totalMinutes: 40,
    servings: 4,
    image: '/images/shakshuka.jpg',
    imageAlt: 'Skillet of bubbling red shakshuka with softly poached eggs, herbs, and crumbled white cheese',
    dietary: ['Vegetarian', 'Gluten-Free'],
    tags: ['Brunch', 'One Pan', 'Eggs', 'Spicy'],
    equipment: ['Large stainless-steel skillet with lid', 'Wooden spoon', 'Pastry brush or serving spoon'],
    targetTemp: 'Gentle covered simmer',
    balance: { salt: 70, fat: 68, acid: 76, heat: 72 },
    ingredients: [
      { name: 'Crushed San Marzano tomatoes', amount: 1, unit: 'can (28 oz)', metricAmount: 790, metricUnit: 'g', pantryKey: 'tomatoes' },
      { name: 'Large eggs', amount: 6, unit: 'whole', metricAmount: 6, metricUnit: 'whole', pantryKey: 'eggs' },
      { name: 'Yellow onion, diced', amount: 1, unit: 'medium', metricAmount: 150, metricUnit: 'g', pantryKey: 'onion' },
      { name: 'Red bell pepper, diced', amount: 1, unit: 'whole', metricAmount: 160, metricUnit: 'g', pantryKey: 'pepper' },
      { name: 'Garlic cloves, minced', amount: 4, unit: 'cloves', metricAmount: 4, metricUnit: 'cloves', pantryKey: 'garlic' },
      { name: 'Extra-virgin olive oil', amount: 3, unit: 'tbsp', metricAmount: 45, metricUnit: 'ml', pantryKey: 'olive oil' },
      { name: 'Crumbled feta cheese', amount: 0.5, unit: 'cup', metricAmount: 75, metricUnit: 'g', pantryKey: 'cheese' },
      { name: 'Honey, mixed with red pepper flakes', amount: 1.5, unit: 'tbsp', metricAmount: 30, metricUnit: 'g', pantryKey: 'honey' },
    ],
    steps: [
      {
        title: 'Soften aromatics',
        instruction:
          'Heat olive oil in a nonreactive stainless-steel skillet over medium heat. Cook diced onion and bell pepper with a pinch of salt until sweet and softened, about 8 minutes.',
        timerSeconds: 480,
        timerLabel: 'Sweat onion and pepper',
      },
      {
        title: 'Bloom garlic and reduce sauce',
        instruction:
          'Stir in garlic until fragrant, then add crushed tomatoes. Simmer uncovered for 12 to 15 minutes until thick enough to hold a spoon trail and no longer tastes raw.',
        timerSeconds: 780,
        timerLabel: 'Reduce shakshuka sauce',
      },
      {
        title: 'Nestle eggs into wells',
        instruction:
          'Carve 6 shallow wells in the sauce and crack an egg into each. Spoon a little warm sauce directly over the clear egg whites surrounding each yolk.',
      },
      {
        title: 'Cover and poach gently',
        instruction:
          'Cover the skillet and cook over low heat for 5 to 7 minutes until whites just set while yolks stay glossy and molten. Finish with feta, herbs, and spicy honey.',
        timerSeconds: 360,
        timerLabel: 'Poach shakshuka eggs',
      },
    ],
    troubleshooting: [
      {
        issue: 'Egg whites stay runny after yolks harden',
        fix: 'Spoon simmering tomato sauce directly over the translucent whites around the yolk, cover tightly, and let residual steam finish setting the tops.',
      },
      {
        issue: 'Tomato sauce tastes tinny or raw',
        fix: 'Always simmer acidic tomatoes in nonreactive stainless steel or enamel rather than raw cast iron. Cook long enough for raw acidity to soften.',
      },
    ],
    scienceNote:
      'Egg whites coagulate around 145°F to 150°F (63°C to 65°C) while yolks thicken above 158°F (70°C). Trapping steam under a lid accelerates top-down white cooking before bottom heat sets the yolk.',
    pairingSuggestion: 'Scoop straight from the skillet with thick torn wedges of Rosemary Focaccia.',
  },
  {
    id: 'cacio-e-pepe',
    title: 'Cacio e Pepe',
    cuisine: 'Italian',
    difficulty: 'Intermediate',
    sourceBook: 'Basics with Babish',
    author: 'Andrew Rea',
    summary:
      'Four ingredients bound purely by emulsified pasta starch, toasted black pepper, and finely grated Pecorino Romano without a drop of cream.',
    prepMinutes: 8,
    cookMinutes: 14,
    totalMinutes: 22,
    servings: 2,
    image: '/images/cacio-e-pepe.jpg',
    imageAlt: 'Silky plate of cacio e pepe pasta with freshly cracked black pepper raining from a wooden mill',
    dietary: ['Vegetarian'],
    tags: ['Pasta', 'Weeknight', 'Technique', '25 Minutes'],
    equipment: ['Wide stainless skillet', 'Fine microplane grater', 'Tongs', 'Pepper mill'],
    targetTemp: 'Off-heat emulsion (~160°F)',
    balance: { salt: 84, fat: 72, acid: 10, heat: 78 },
    ingredients: [
      { name: 'Bronze-die spaghetti or tonnarelli', amount: 8, unit: 'oz', metricAmount: 225, metricUnit: 'g', pantryKey: 'pasta' },
      { name: 'Pecorino Romano, finely grated', amount: 1.25, unit: 'cups', metricAmount: 100, metricUnit: 'g', pantryKey: 'parmesan' },
      { name: 'Whole black peppercorns, coarsely cracked', amount: 2, unit: 'tsp', metricAmount: 6, metricUnit: 'g', pantryKey: 'black pepper' },
      { name: 'Unsalted butter', amount: 1.5, unit: 'tbsp', metricAmount: 21, metricUnit: 'g', pantryKey: 'butter' },
      { name: 'Kosher salt, for pasta water', amount: 1, unit: 'tbsp', metricAmount: 9, metricUnit: 'g', pantryKey: 'salt' },
    ],
    steps: [
      {
        title: 'Cook pasta in shallow salted water',
        instruction:
          'Boil spaghetti in a wide skillet with just enough salted water to cover. Shallow water concentrates starch, turning the cooking liquid cloudy and thick.',
        timerSeconds: 480,
        timerLabel: 'Boil pasta al dente',
      },
      {
        title: 'Toast black pepper gently',
        instruction:
          'In a separate skillet over medium-low heat, toast freshly cracked pepper in butter for 60 seconds until intensely floral without burning.',
        timerSeconds: 60,
        timerLabel: 'Toast black pepper',
      },
      {
        title: 'Build the emulsion off heat',
        instruction:
          'Transfer al dente pasta with tongs into the pepper skillet along with 1/2 cup starchy water. Remove pan from direct heat and toss vigorously while dusting in Pecorino in small handfuls.',
      },
      {
        title: 'Adjust sheen and serve immediately',
        instruction:
          'Splash extra pasta water a tablespoon at a time until a glossy sauce clings to every strand. Twirl immediately into warm bowls and top with fresh pepper.',
      },
    ],
    troubleshooting: [
      {
        issue: 'Cheese clumped into stringy ropes',
        fix: 'The pan was too hot when cheese hit the liquid. Kill the burner and wait 15 seconds before tossing finely grated Pecorino with starchy water.',
      },
      {
        issue: 'Sauce feels watery',
        fix: 'Too much water in the boiling pot diluted starch. Next time use less water in a wide skillet and keep tossing so evaporation thickens the emulsion.',
      },
    ],
    scienceNote:
      'Gelatinized wheat starch prevents Pecorino casein proteins from coalescing when heated moderately, locking water and milk fat into a smooth restaurant-grade sauce.',
    pairingSuggestion: 'Balance its sharp richness with a crisp arugula salad dressed in lemon juice and olive oil.',
  },
  {
    id: 'herb-garlic-brioche',
    title: 'Herb-Garlic Pull-Apart Brioche',
    cuisine: 'French',
    difficulty: 'Intermediate',
    sourceBook: 'Basics with Babish',
    author: 'Andrew Rea',
    summary:
      'Tender butter-enriched brioche dough balls dipped in garlic-herb butter, baked into a glossy pull-apart centerpiece loaf.',
    prepMinutes: 45,
    cookMinutes: 32,
    totalMinutes: 210,
    servings: 10,
    image: '/images/brioche.jpg',
    imageAlt: 'Warm golden herb-garlic pull-apart brioche loaf being brushed with melted herb butter',
    dietary: ['Vegetarian'],
    tags: ['Bread', 'Enriched Dough', 'Gathering', 'Savory'],
    equipment: ['Stand mixer with dough hook', 'Springform or bundt pan', 'Pastry brush', 'Thermometer'],
    targetTemp: '190°F (88°C) internal crumb',
    balance: { salt: 72, fat: 88, acid: 12, heat: 65 },
    ingredients: [
      { name: 'Bread flour', amount: 4, unit: 'cups', metricAmount: 500, metricUnit: 'g', pantryKey: 'flour' },
      { name: 'Unsalted butter, softened', amount: 1, unit: 'cup', metricAmount: 225, metricUnit: 'g', pantryKey: 'butter' },
      { name: 'Whole milk, lukewarm', amount: 0.75, unit: 'cup', metricAmount: 180, metricUnit: 'ml', pantryKey: 'milk' },
      { name: 'Large eggs', amount: 3, unit: 'whole', metricAmount: 3, metricUnit: 'whole', pantryKey: 'eggs' },
      { name: 'Instant dry yeast', amount: 2.25, unit: 'tsp', metricAmount: 7, metricUnit: 'g', pantryKey: 'yeast' },
      { name: 'Garlic cloves, finely grated', amount: 4, unit: 'cloves', metricAmount: 4, metricUnit: 'cloves', pantryKey: 'garlic' },
      { name: 'Fresh parsley & chives, minced', amount: 0.5, unit: 'cup', metricAmount: 25, metricUnit: 'g', pantryKey: 'herbs' },
      { name: 'Kosher salt', amount: 1.5, unit: 'tsp', metricAmount: 8, metricUnit: 'g', pantryKey: 'salt' },
    ],
    steps: [
      {
        title: 'Build dough before adding butter',
        instruction:
          'Mix flour, milk, eggs, yeast, and salt until elastic and pulling clean from the bowl. Add softened butter one tablespoon at a time, waiting until each disappears.',
        timerSeconds: 600,
        timerLabel: 'Incorporate brioche butter',
      },
      {
        title: 'Bulk ferment until doubled',
        instruction:
          'Cover and rise in a warm spot for 90 minutes, or chill overnight for easier rolling and richer dairy aroma.',
        timerSeconds: 5400,
        timerLabel: 'Bulk proof brioche',
      },
      {
        title: 'Coat dough balls and stack',
        instruction:
          'Roll dough into golf-ball-sized rounds, dip briefly in melted garlic-herb butter, and nestle in staggered layers inside a greased pan. Proof 45 minutes until puffy.',
        timerSeconds: 2700,
        timerLabel: 'Second proof in pan',
      },
      {
        title: 'Bake and glaze warm',
        instruction:
          'Bake at 350°F (175°C) for 30 to 34 minutes until deeply bronzed and internal temp reaches 190°F. Brush immediately with remaining herb butter and flaky salt.',
        timerSeconds: 1920,
        timerLabel: 'Bake pull-apart brioche',
        tempHint: '350°F / 175°C',
      },
    ],
    troubleshooting: [
      {
        issue: 'Butter smears and refuses to incorporate',
        fix: 'Dough warmed up past 78°F or butter was melted. Chill the bowl 15 minutes and continue kneading at medium speed.',
      },
      {
        issue: 'Center stays doughy while crust burns',
        fix: 'Tent loosely with foil after 20 minutes and confirm center hits 190°F with an instant-read thermometer.',
      },
    ],
    scienceNote:
      'Fat coats gluten strands and slows linkage formation, which is why brioche develops gluten first before incorporating softened butter.',
    pairingSuggestion: 'Serve straight out of the oven with roast chicken, braised dishes, or crisp gnocchi.',
  },
  {
    id: 'crispy-gnocchi',
    title: 'Crispy Gnocchi with Gorgonzola',
    cuisine: 'Italian',
    difficulty: 'Intermediate',
    sourceBook: 'Basics with Babish',
    author: 'Andrew Rea',
    summary:
      'Pan-seared golden potato gnocchi contrasted with a silky blue-cheese sauce, cracked black pepper, and fresh chopped parsley.',
    prepMinutes: 15,
    cookMinutes: 18,
    totalMinutes: 33,
    servings: 4,
    image: '/images/gnocchi.jpg',
    imageAlt: 'Plate of pan-seared golden crispy gnocchi drizzled with creamy gorgonzola sauce and fresh parsley',
    dietary: ['Vegetarian'],
    tags: ['Pasta', 'Comfort', 'Pan-Seared', 'Cheese'],
    equipment: ['Large heavy skillet', 'Small saucepan', 'Tongs or spatula'],
    targetTemp: 'Medium-high dry sear',
    balance: { salt: 80, fat: 84, acid: 20, heat: 68 },
    ingredients: [
      { name: 'Potato gnocchi (fresh or packaged)', amount: 16, unit: 'oz', metricAmount: 450, metricUnit: 'g', pantryKey: 'potato' },
      { name: 'Gorgonzola dolce, crumbled', amount: 4, unit: 'oz', metricAmount: 115, metricUnit: 'g', pantryKey: 'cheese' },
      { name: 'Heavy cream', amount: 0.75, unit: 'cup', metricAmount: 180, metricUnit: 'ml', pantryKey: 'cream' },
      { name: 'Unsalted butter', amount: 2, unit: 'tbsp', metricAmount: 28, metricUnit: 'g', pantryKey: 'butter' },
      { name: 'Fresh parsley, finely chopped', amount: 3, unit: 'tbsp', metricAmount: 12, metricUnit: 'g', pantryKey: 'herbs' },
      { name: 'Pinch of freshly grated nutmeg', amount: 0.25, unit: 'tsp', metricAmount: 1, metricUnit: 'g', pantryKey: 'nutmeg' },
    ],
    steps: [
      {
        title: 'Skip boiling and sear direct',
        instruction:
          'Melt butter in a wide skillet over medium-high heat. Arrange dry gnocchi in a single uncrowded layer and let sit undisturbed 3 minutes until deeply browned underneath.',
        timerSeconds: 180,
        timerLabel: 'Sear gnocchi first side',
      },
      {
        title: 'Flip to crisp edges',
        instruction:
          'Flip and brown another 2 to 3 minutes until crisp outside while tender and pillowy inside.',
        timerSeconds: 150,
        timerLabel: 'Sear gnocchi second side',
      },
      {
        title: 'Melt Gorgonzola into cream',
        instruction:
          'Warm cream gently with nutmeg, pull off the burner, and whisk in crumbled Gorgonzola dolce until completely velvety.',
      },
      {
        title: 'Plate and garnish',
        instruction:
          'Spoon warm cheese sauce over crispy gnocchi right before serving so exteriors keep their crunch. Finish with chopped parsley.',
      },
    ],
    troubleshooting: [
      {
        issue: 'Gnocchi stick or turn gummy',
        fix: 'Do not crowd the skillet or stir too early. Let a golden starch crust release naturally before turning.',
      },
      {
        issue: 'Cheese sauce feels grainy',
        fix: 'High boil splits aged blue cheeses. Melt Gorgonzola off direct heat in gently steamed cream.',
      },
    ],
    scienceNote:
      'Pan-searing gnocchi directly in butter avoids excess boiling water that dilutes surface starch, promoting even crispness and rapid browning.',
    pairingSuggestion: 'Serve with a sharp glass of red wine and bitter greens tossed with red wine vinegar.',
  },
  {
    id: 'neapolitan-pizza',
    title: 'Neapolitan-Style Blistered Pizza',
    cuisine: 'Italian',
    difficulty: 'Advanced',
    sourceBook: 'Basics with Babish',
    author: 'Andrew Rea',
    summary:
      'Cold-fermented elastic dough stretched thin, topped sparingly with crushed plum tomatoes, fresh mozzarella, and basil, then blasted under peak oven heat.',
    prepMinutes: 35,
    cookMinutes: 8,
    totalMinutes: 4320,
    servings: 4,
    image: '/images/pizza.jpg',
    imageAlt: 'Overhead shot of blistered Neapolitan-style margherita pizza with melted mozzarella and fresh basil on a floured wooden board',
    dietary: ['Vegetarian'],
    tags: ['Pizza', 'High Heat', 'Fermented', 'Weekend Project'],
    equipment: ['Baking steel or pizza stone', 'Pizza peel', 'Digital scale'],
    targetTemp: '500–550°F (260–290°C) preheated steel',
    balance: { salt: 76, fat: 68, acid: 64, heat: 92 },
    ingredients: [
      { name: 'Tipo 00 or bread flour', amount: 4, unit: 'cups', metricAmount: 500, metricUnit: 'g', pantryKey: 'flour' },
      { name: 'Cold water (65% hydration)', amount: 1.35, unit: 'cups', metricAmount: 325, metricUnit: 'ml', pantryKey: 'water' },
      { name: 'Fine sea salt', amount: 2.5, unit: 'tsp', metricAmount: 15, metricUnit: 'g', pantryKey: 'salt' },
      { name: 'Instant dry yeast', amount: 0.5, unit: 'tsp', metricAmount: 1.5, metricUnit: 'g', pantryKey: 'yeast' },
      { name: 'Crushed San Marzano tomatoes', amount: 1, unit: 'cup', metricAmount: 240, metricUnit: 'g', pantryKey: 'tomatoes' },
      { name: 'Fresh mozzarella, torn and patted dry', amount: 8, unit: 'oz', metricAmount: 225, metricUnit: 'g', pantryKey: 'cheese' },
      { name: 'Fresh basil leaves', amount: 12, unit: 'leaves', metricAmount: 12, metricUnit: 'leaves', pantryKey: 'basil' },
    ],
    steps: [
      {
        title: 'Mix and knead elastic dough',
        instruction:
          'Dissolve salt in water, add flour and yeast, and knead 8 to 10 minutes until smooth. Rest 20 minutes, divide into four 210g balls, and box airtight.',
        timerSeconds: 480,
        timerLabel: 'Knead pizza dough',
      },
      {
        title: 'Cold ferment 48 to 72 hours',
        instruction:
          'Refrigerate dough balls for 2 to 3 days. Slow enzyme activity builds blistered leoparding and complex aroma without burning yeast out early.',
      },
      {
        title: 'Preheat baking steel thoroughly',
        instruction:
          'Place a baking steel on the upper-middle rack and preheat at maximum oven temp (500 to 550°F) for a full 45 to 60 minutes.',
        timerSeconds: 2700,
        timerLabel: 'Preheat baking steel',
        tempHint: '500–550°F',
      },
      {
        title: 'Stretch, dress lightly, and bake',
        instruction:
          'Press dough outward from the center leaving a puffy cornicione rim. Spread a thin coat of tomato, scatter dry mozzarella, and bake 5 to 7 minutes under blazing heat (switch to broil for the final 90 seconds if needed). Top with fresh basil.',
        timerSeconds: 360,
        timerLabel: 'Bake Neapolitan pizza',
      },
    ],
    troubleshooting: [
      {
        issue: 'Soggy soupy center',
        fix: 'Fresh mozzarella holds excess whey. Tear pieces onto paper towels 20 minutes before topping and use a lighter hand with tomato sauce.',
      },
      {
        issue: 'Dough shrinks back when stretching',
        fix: 'Pull dough from the fridge at least 2 hours before shaping so chilled gluten relaxes to room temperature.',
      },
    ],
    scienceNote:
      'Carbon steel conducts heat far faster than ceramic stone, replicating a brick hearth floor so ovenspring and blistering finish before the crust dehydrates.',
    pairingSuggestion: 'Drizzle sparingly with grassy olive oil and cracked chili flakes out of the oven.',
  },
  {
    id: 'ny-bagels',
    title: 'New York Cold-Ferment Bagels',
    cuisine: 'American',
    difficulty: 'Advanced',
    sourceBook: 'Basics with Babish',
    author: 'Andrew Rea',
    summary:
      'Dense, chewy, blistered bagels shaped by hand, cold-fermented for up to 3 days, boiled in barley-malt water, and baked glossy.',
    prepMinutes: 45,
    cookMinutes: 22,
    totalMinutes: 4320,
    servings: 8,
    image: '/images/bagels.jpg',
    imageAlt: 'Blistered golden New York bagel sliced open with cream cheese, smoked salmon, red onion, and capers',
    dietary: ['Vegetarian', 'Vegan', 'Dairy-Free'],
    tags: ['Bread', 'Boiled & Baked', 'Cold Ferment', 'Breakfast'],
    equipment: ['Stand mixer', 'Large pot for boiling', 'Slotted spider', 'Parchment-lined sheet'],
    targetTemp: '450°F (230°C) convection finish',
    balance: { salt: 70, fat: 15, acid: 18, heat: 78 },
    ingredients: [
      { name: 'Bread flour (high protein)', amount: 5.5, unit: 'cups', metricAmount: 700, metricUnit: 'g', pantryKey: 'flour' },
      { name: 'Room-temperature water (50% hydration)', amount: 1.5, unit: 'cups', metricAmount: 350, metricUnit: 'ml', pantryKey: 'water' },
      { name: 'Instant dry yeast', amount: 1, unit: 'tsp', metricAmount: 3, metricUnit: 'g', pantryKey: 'yeast' },
      { name: 'Barley malt syrup (plus 1 tbsp for boil)', amount: 2, unit: 'tbsp', metricAmount: 42, metricUnit: 'g', pantryKey: 'honey' },
      { name: 'Kosher salt', amount: 1.5, unit: 'tsp', metricAmount: 10, metricUnit: 'g', pantryKey: 'salt' },
      { name: 'Baking soda, for boiling water', amount: 1, unit: 'tsp', metricAmount: 5, metricUnit: 'g', pantryKey: 'baking soda' },
    ],
    steps: [
      {
        title: 'Mix stiff low-hydration dough',
        instruction:
          'Combine bread flour, water, yeast, 25g barley malt syrup, and salt. Knead until smooth and tight, about 8 to 10 minutes.',
        timerSeconds: 540,
        timerLabel: 'Knead bagel dough',
      },
      {
        title: 'Shape rings with two-finger method',
        instruction:
          'Divide into 8 balls (about 135g each). Poke two fingers through the center of each ball and stretch gently into an even ring without seam breaks.',
      },
      {
        title: 'Cold ferment covered',
        instruction:
          'Transfer shaped rings to an oiled, covered sheet and chill up to 3 days. Cold fermentation builds microscopic gas bubbles beneath the skin for signature blistering.',
      },
      {
        title: 'Boil briefly in alkaline malt bath',
        instruction:
          'Simmer water with 1 tbsp barley malt syrup and 1 tsp baking soda. Drop bagels in and boil 45 seconds per side, then transfer directly to parchment.',
        timerSeconds: 90,
        timerLabel: 'Boil bagel batch',
      },
      {
        title: 'Bake blistered and glossy',
        instruction:
          'Bake at 450°F (230°C) for 18 to 22 minutes, rotating sheets twice and flipping on convection for the final 10 minutes to brown evenly.',
        timerSeconds: 1200,
        timerLabel: 'Bake bagels',
        tempHint: '450°F / 230°C',
      },
    ],
    troubleshooting: [
      {
        issue: 'Bagels split open while boiling',
        fix: 'Use the poke-and-stretch doughnut method instead of rope-twisting around your palm, which creates weak seams.',
      },
      {
        issue: 'Flat dull crust without micro-blisters',
        fix: 'Extend the cold ferment closer to 72 hours and ensure baking soda is added to the boiling water bath.',
      },
    ],
    scienceNote:
      'Low 50% hydration plus a brief alkaline boil gelatinizes the exterior starch layer, locking crumb expansion early so baked bagels stay dense and pleasantly chewy.',
    pairingSuggestion: 'Split and spread with whipped cream cheese, smoked salmon, capers, and shaved red onion.',
  },
  {
    id: 'squash-ravioli',
    title: 'Butternut Squash Ravioli in Brown Butter',
    cuisine: 'Italian',
    difficulty: 'Advanced',
    sourceBook: 'Basics with Babish',
    author: 'Andrew Rea',
    summary:
      'Silky handmade egg pasta pockets filled with roasted squash and nutmeg, glossed in nutty brown butter and crackling fried sage leaves.',
    prepMinutes: 60,
    cookMinutes: 35,
    totalMinutes: 95,
    servings: 4,
    image: '/images/ravioli.jpg',
    imageAlt: 'Handmade square butternut squash ravioli glistening in brown butter with whole crispy sage leaves on a speckled plate',
    dietary: ['Vegetarian'],
    tags: ['Fresh Pasta', 'Filled Pasta', 'Autumn', 'Dinner Party'],
    equipment: ['Pasta roller or long pin', 'Piping bag', 'Sheet pan', 'Wide sauté pan'],
    targetTemp: 'Gentle poaching water',
    balance: { salt: 70, fat: 86, acid: 24, heat: 55 },
    ingredients: [
      { name: 'Fresh egg pasta dough', amount: 1, unit: 'batch', metricAmount: 420, metricUnit: 'g', pantryKey: 'flour' },
      { name: 'Butternut squash, peeled and cubed', amount: 1.5, unit: 'lb', metricAmount: 680, metricUnit: 'g', pantryKey: 'squash' },
      { name: 'Unsalted butter', amount: 6, unit: 'tbsp', metricAmount: 85, metricUnit: 'g', pantryKey: 'butter' },
      { name: 'Whole fresh sage leaves', amount: 16, unit: 'leaves', metricAmount: 16, metricUnit: 'leaves', pantryKey: 'herbs' },
      { name: 'Parmigiano-Reggiano, grated', amount: 0.75, unit: 'cup', metricAmount: 75, metricUnit: 'g', pantryKey: 'parmesan' },
      { name: 'Freshly grated nutmeg', amount: 0.25, unit: 'tsp', metricAmount: 1, metricUnit: 'g', pantryKey: 'nutmeg' },
    ],
    steps: [
      {
        title: 'Roast squash until caramelized',
        instruction:
          'Roast squash cubes at 400°F (205°C) until deeply caramelized and dry, about 30 minutes. Mash smooth with Parmesan, salt, and nutmeg, then chill completely.',
        timerSeconds: 1800,
        timerLabel: 'Roast butternut squash',
        tempHint: '400°F / 205°C',
      },
      {
        title: 'Roll paper-thin pasta sheets',
        instruction:
          'Roll rested egg dough through progressively narrower settings until you can clearly read hand shadows beneath the sheet.',
      },
      {
        title: 'Pipe, press air out, and seal',
        instruction:
          'Pipe neat mounds of filling onto one sheet. Mist edges lightly with water, drape the second sheet over, press gently around every mound to expel all trapped air bubbles, and cut into clean squares.',
      },
      {
        title: 'Poach gently and finish in noisette butter',
        instruction:
          'Brown butter in a wide skillet with whole sage leaves until nutty and amber. Poach ravioli in barely simmering salted water for 3 minutes, lift directly into butter with a splash of pasta water, and gloss.',
        timerSeconds: 180,
        timerLabel: 'Poach fresh ravioli',
      },
    ],
    troubleshooting: [
      {
        issue: 'Ravioli burst open in the pot',
        fix: 'Trapped air pockets expand rapidly in boiling water. Press firmly around each filling mound before sealing and keep water at a lazy simmer, never a rolling boil.',
      },
      {
        issue: 'Brown butter burns bitter',
        fix: 'Watch milk solids closely once foaming starts; pull the skillet off heat the moment they smell toasted hazelnut and add pasta water to halt browning.',
      },
    ],
    scienceNote:
      'Roasting squash instead of steaming evaporates free moisture so the filling stays dense inside delicate pasta seams without leaking water.',
    pairingSuggestion: 'Finish with black pepper and a bright glass of crisp dry white wine or light red.',
  },
  {
    id: 'ember-ribeye',
    title: 'Ember-Seared Bone-In Ribeye',
    cuisine: 'American BBQ',
    difficulty: 'Master',
    sourceBook: 'The Franklin Barbecue Collection',
    author: 'Aaron Franklin & Jordan Mackay',
    summary:
      'Thick-cut marbled ribeye gently brought up to target internal temperature via reverse sear, then seared directly over white-hot oak coals for an intense charred crust.',
    prepMinutes: 20,
    cookMinutes: 40,
    totalMinutes: 60,
    servings: 2,
    image: '/images/steak.jpg',
    imageAlt: 'Thick bone-in ribeye steak searing directly on glowing orange charcoal embers with rising wood smoke',
    dietary: ['Gluten-Free', 'Dairy-Free'],
    tags: ['Live Fire', 'Steak', 'Reverse Sear', 'Thermometer Required'],
    equipment: ['Charcoal chimney starter', 'Lump hardwood charcoal', 'Heavy metal tongs', 'Instant-read thermometer'],
    targetTemp: '130°F (54°C) pulled medium-rare',
    balance: { salt: 82, fat: 88, acid: 14, heat: 96 },
    ingredients: [
      { name: 'Thick-cut bone-in ribeye (2 inches)', amount: 2, unit: 'lb', metricAmount: 900, metricUnit: 'g', pantryKey: 'beef' },
      { name: 'Coarse kosher salt', amount: 2, unit: 'tbsp', metricAmount: 18, metricUnit: 'g', pantryKey: 'salt' },
      { name: 'Coarsely cracked black pepper', amount: 1, unit: 'tbsp', metricAmount: 8, metricUnit: 'g', pantryKey: 'black pepper' },
    ],
    steps: [
      {
        title: 'Light charcoal to white-ash glow',
        instruction:
          'Fill a chimney halfway with lump charcoal and ignite. Wait roughly 15 minutes until coals glow bright orange and cusp toward white ash, then dump to create a distinct hot zone and cool zone.',
        timerSeconds: 900,
        timerLabel: 'Ignite charcoal bed',
      },
      {
        title: 'Season generously and temper',
        instruction:
          'Pat steak completely dry on every surface. Season liberally on all sides including fat cap with kosher salt and coarse pepper right before hitting the indirect cool zone.',
      },
      {
        title: 'Slow indirect bring-up',
        instruction:
          'Place the steak on the cool indirect side away from glowing embers. Roast gently covered until internal temperature reaches 118°F (48°C) for medium-rare, flipping once halfway.',
        timerSeconds: 1500,
        timerLabel: 'Indirect reverse sear',
        tempHint: 'Target 118°F / 48°C before sear',
      },
      {
        title: 'Caveman sear and rest',
        instruction:
          'Move directly onto glowing embers or blazing grate for 60 to 90 seconds per side until a deep mahogany crust forms and internal hits 130°F. Rest 10 minutes on a warm board before slicing against the grain.',
        timerSeconds: 600,
        timerLabel: 'Rest ribeye steak',
        tempHint: 'Final 130–133°F medium-rare',
      },
    ],
    troubleshooting: [
      {
        issue: 'Gray overcooked band beneath crust',
        fix: 'Starting on high heat pushes moisture boiling inward. Reverse-searing low first dries the exterior so final high-heat contact crusts instantly.',
      },
      {
        issue: 'Coals flare aggressively with grease',
        fix: 'Manage airflow by damping vents or temporarily shifting steak off the flame flare onto the indirect zone until smoke clears blue and clean.',
      },
    ],
    scienceNote:
      'Gentle dry indirect heat evaporates surface water below 120°F so the Maillard reaction begins immediately upon hitting white-hot coals above 350°F.',
    pairingSuggestion: 'Serve sliced thick with flaky salt alongside skillet cornbread or charred scallions.',
  },
  {
    id: 'babka-trio',
    title: 'Twisted Chocolate & Cinnamon Babka',
    cuisine: 'Eastern European',
    difficulty: 'Master',
    sourceBook: 'Basics with Babish',
    author: 'Andrew Rea',
    summary:
      'Rich brioche-style dough rolled paper-thin, swirled with bittersweet chocolate or cinnamon streusel, split lengthwise, and tightly braided into a soaring caramelized loaf.',
    prepMinutes: 65,
    cookMinutes: 40,
    totalMinutes: 300,
    servings: 12,
    image: '/images/babka.jpg',
    imageAlt: 'Three baked loaves of twisted babka: chocolate swirl, cinnamon crumb streusel, and savory everything seasoning',
    dietary: ['Vegetarian'],
    tags: ['Pastry', 'Braiding', 'Chocolate', 'Weekend Project'],
    equipment: ['Stand mixer', '9x5-inch loaf pan', 'Offset spatula', 'Bench scraper', 'Thermometer'],
    targetTemp: '190°F (88°C) internal center',
    balance: { salt: 42, fat: 84, acid: 14, heat: 65 },
    ingredients: [
      { name: 'Bread flour', amount: 4, unit: 'cups', metricAmount: 500, metricUnit: 'g', pantryKey: 'flour' },
      { name: 'Unsalted butter, divided', amount: 1.25, unit: 'cups', metricAmount: 280, metricUnit: 'g', pantryKey: 'butter' },
      { name: 'Dark chocolate (70%), chopped', amount: 6, unit: 'oz', metricAmount: 170, metricUnit: 'g', pantryKey: 'chocolate' },
      { name: 'Sugar (for dough, filling, and syrup)', amount: 1, unit: 'cup', metricAmount: 200, metricUnit: 'g', pantryKey: 'sugar' },
      { name: 'Large eggs', amount: 3, unit: 'whole', metricAmount: 3, metricUnit: 'whole', pantryKey: 'eggs' },
      { name: 'Whole milk, lukewarm', amount: 0.75, unit: 'cup', metricAmount: 180, metricUnit: 'ml', pantryKey: 'milk' },
      { name: 'Instant dry yeast', amount: 2.25, unit: 'tsp', metricAmount: 7, metricUnit: 'g', pantryKey: 'yeast' },
      { name: 'Cocoa powder or ground cinnamon', amount: 0.33, unit: 'cup', metricAmount: 35, metricUnit: 'g', pantryKey: 'cinnamon' },
    ],
    steps: [
      {
        title: 'Mix and chill enriched dough',
        instruction:
          'Develop elastic dough with flour, milk, eggs, sugar, and yeast, then gradually incorporate softened butter. Chill overnight so butter firms up for razor-clean slicing.',
      },
      {
        title: 'Spread filling and roll tight',
        instruction:
          'Roll chilled dough into a large thin rectangle. Spread smooth melted chocolate-butter-cocoa paste edge to edge and roll tightly into a snug log. Freeze 15 minutes to firm seams.',
        timerSeconds: 900,
        timerLabel: 'Firm babka log in freezer',
      },
      {
        title: 'Split lengthwise and braid',
        instruction:
          'Slice the log completely down the center lengthwise exposing dozens of dark ribbon layers. Twist the two halves tightly over each other keeping cut layers facing upward, then nestle into a lined loaf pan.',
      },
      {
        title: 'Proof, bake, and brush syrup',
        instruction:
          'Proof 60 to 90 minutes until puffy. Bake at 350°F (175°C) for 38 to 42 minutes until center reads 190°F. Brush warm loaf immediately with simple syrup to lock in gloss and moisture.',
        timerSeconds: 2400,
        timerLabel: 'Bake braided babka',
        tempHint: '350°F / 175°C',
      },
    ],
    troubleshooting: [
      {
        issue: 'Filling smears out while twisting',
        fix: 'The log softened too much on the counter. Freeze it briefly for 15 minutes before slicing cleanly down the center.',
      },
      {
        issue: 'Top browns black before inside bakes',
        fix: 'Enriched sugar dough caramelizes quickly. Tent loosely with foil at minute 25 and confirm internal center hits 190°F.',
      },
    ],
    scienceNote:
      'Brushing hot loaf surfaces with boiled sugar syrup prevents rapid crust dehydration as rich butter cools, giving bakery-style tenderness for days.',
    pairingSuggestion: 'Serve thick sliced beside hot black coffee or espresso.',
  },
];
