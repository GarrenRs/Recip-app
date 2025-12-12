import { Recipe, Ingredient, RecipeIngredient } from "@/lib/types";

export const localRecipeDatabase: Recipe[] = [
  {
    id: "1",
    titleEn: "Shakshuka",
    titleAr: "شكشوكة",
    cuisineTag: "Middle Eastern",
    countryCode: "DZ",
    matchScore: 0,
    estimatedCost: { value: 350, currency: "DZD" },
    prepTimeMinutes: 25,
    difficulty: "easy",
    servings: 4,
    ingredients: [
      { nameEn: "Tomato", nameAr: "طماطم", quantity: "4 large", baseQuantity: 4, unit: "pieces", available: false },
      { nameEn: "Eggs", nameAr: "بيض", quantity: "4 pieces", baseQuantity: 4, unit: "pieces", available: false },
      { nameEn: "Onion", nameAr: "بصل", quantity: "1 large", baseQuantity: 1, unit: "pieces", available: false },
      { nameEn: "Garlic", nameAr: "ثوم", quantity: "3 cloves", baseQuantity: 3, unit: "cloves", available: false },
      { nameEn: "Bell Pepper", nameAr: "فلفل رومي", quantity: "1 medium", baseQuantity: 1, unit: "pieces", available: false },
      { nameEn: "Cumin", nameAr: "كمون", quantity: "1 tsp", baseQuantity: 1, unit: "tsp", available: false },
      { nameEn: "Paprika", nameAr: "بابريكا", quantity: "1 tsp", baseQuantity: 1, unit: "tsp", available: false },
      { nameEn: "Olive Oil", nameAr: "زيت زيتون", quantity: "2 tbsp", baseQuantity: 2, unit: "tbsp", available: false },
    ],
    instructions: [
      { step: 1, textEn: "Heat olive oil in a large skillet over medium heat.", textAr: "سخّن زيت الزيتون في مقلاة كبيرة على نار متوسطة." },
      { step: 2, textEn: "Add diced onion and bell pepper, cook until softened.", textAr: "أضف البصل والفلفل المقطّع، واطهِ حتى يلين." },
      { step: 3, textEn: "Add garlic and spices, cook for 1 minute.", textAr: "أضف الثوم والتوابل، واطهِ لمدة دقيقة." },
      { step: 4, textEn: "Add crushed tomatoes and simmer for 10 minutes.", textAr: "أضف الطماطم المهروسة واتركها تغلي لمدة 10 دقائق." },
      { step: 5, textEn: "Make wells in the sauce and crack eggs into them.", textAr: "اصنع تجاويف في الصلصة واكسر البيض فيها." },
      { step: 6, textEn: "Cover and cook until eggs are set, about 5-7 minutes.", textAr: "غطِّ واطهِ حتى ينضج البيض، حوالي 5-7 دقائق." },
    ],
    nutritionPerServing: { calories: 220, protein: 12, carbs: 15, fat: 14 },
    shoppingSuggestions: [],
    substitutions: [
      { original: "Bell Pepper", substitute: "Green Chili", originalAr: "فلفل رومي", substituteAr: "فلفل أخضر حار" },
    ],
  },
  {
    id: "2",
    titleEn: "Chicken Tagine with Olives",
    titleAr: "طاجين الدجاج بالزيتون",
    cuisineTag: "North African",
    countryCode: "MA",
    matchScore: 0,
    estimatedCost: { value: 800, currency: "DZD" },
    prepTimeMinutes: 60,
    difficulty: "medium",
    servings: 4,
    ingredients: [
      { nameEn: "Chicken", nameAr: "دجاج", quantity: "1 kg", baseQuantity: 1000, unit: "g", available: false },
      { nameEn: "Onion", nameAr: "بصل", quantity: "2 large", baseQuantity: 2, unit: "pieces", available: false },
      { nameEn: "Garlic", nameAr: "ثوم", quantity: "4 cloves", baseQuantity: 4, unit: "cloves", available: false },
      { nameEn: "Lemon", nameAr: "ليمون", quantity: "2 preserved", baseQuantity: 2, unit: "pieces", available: false },
      { nameEn: "Olive Oil", nameAr: "زيت زيتون", quantity: "3 tbsp", baseQuantity: 3, unit: "tbsp", available: false },
      { nameEn: "Cumin", nameAr: "كمون", quantity: "1 tsp", baseQuantity: 1, unit: "tsp", available: false },
      { nameEn: "Cilantro", nameAr: "كزبرة", quantity: "1 bunch", baseQuantity: 1, unit: "bunch", available: false },
    ],
    instructions: [
      { step: 1, textEn: "Marinate chicken with spices for 30 minutes.", textAr: "تبّل الدجاج بالتوابل لمدة 30 دقيقة." },
      { step: 2, textEn: "Brown chicken in olive oil.", textAr: "حمّر الدجاج في زيت الزيتون." },
      { step: 3, textEn: "Add onions and cook until golden.", textAr: "أضف البصل واطهِ حتى يصبح ذهبياً." },
      { step: 4, textEn: "Add preserved lemons and olives.", textAr: "أضف الليمون المخلّل والزيتون." },
      { step: 5, textEn: "Cover and simmer for 45 minutes.", textAr: "غطِّ واتركه يغلي على نار هادئة لمدة 45 دقيقة." },
      { step: 6, textEn: "Garnish with fresh cilantro and serve.", textAr: "زيّن بالكزبرة الطازجة وقدّم." },
    ],
    nutritionPerServing: { calories: 380, protein: 35, carbs: 12, fat: 22 },
    shoppingSuggestions: [],
    substitutions: [],
  },
  {
    id: "3",
    titleEn: "Hummus",
    titleAr: "حمص",
    cuisineTag: "Middle Eastern",
    countryCode: "LB",
    matchScore: 0,
    estimatedCost: { value: 250, currency: "DZD" },
    prepTimeMinutes: 15,
    difficulty: "easy",
    servings: 6,
    ingredients: [
      { nameEn: "Chickpeas", nameAr: "حمص", quantity: "400g can", baseQuantity: 400, unit: "g", available: false },
      { nameEn: "Tahini", nameAr: "طحينة", quantity: "3 tbsp", baseQuantity: 3, unit: "tbsp", available: false },
      { nameEn: "Lemon", nameAr: "ليمون", quantity: "2 pieces", baseQuantity: 2, unit: "pieces", available: false },
      { nameEn: "Garlic", nameAr: "ثوم", quantity: "2 cloves", baseQuantity: 2, unit: "cloves", available: false },
      { nameEn: "Olive Oil", nameAr: "زيت زيتون", quantity: "3 tbsp", baseQuantity: 3, unit: "tbsp", available: false },
      { nameEn: "Cumin", nameAr: "كمون", quantity: "1/2 tsp", baseQuantity: 0.5, unit: "tsp", available: false },
    ],
    instructions: [
      { step: 1, textEn: "Drain and rinse chickpeas.", textAr: "صفّي واغسل الحمص." },
      { step: 2, textEn: "Blend chickpeas with tahini, lemon juice, and garlic.", textAr: "اخلط الحمص مع الطحينة وعصير الليمون والثوم." },
      { step: 3, textEn: "Add olive oil and cumin while blending.", textAr: "أضف زيت الزيتون والكمون أثناء الخلط." },
      { step: 4, textEn: "Blend until smooth and creamy.", textAr: "اخلط حتى يصبح ناعماً وكريمياً." },
      { step: 5, textEn: "Serve with a drizzle of olive oil and paprika.", textAr: "قدّم مع رذاذ من زيت الزيتون والبابريكا." },
    ],
    nutritionPerServing: { calories: 180, protein: 7, carbs: 20, fat: 9 },
    shoppingSuggestions: [],
    substitutions: [],
  },
  {
    id: "4",
    titleEn: "Couscous with Vegetables",
    titleAr: "كسكس بالخضار",
    cuisineTag: "North African",
    countryCode: "DZ",
    matchScore: 0,
    estimatedCost: { value: 500, currency: "DZD" },
    prepTimeMinutes: 45,
    difficulty: "medium",
    servings: 6,
    ingredients: [
      { nameEn: "Rice", nameAr: "أرز", quantity: "500g", baseQuantity: 500, unit: "g", available: false },
      { nameEn: "Carrot", nameAr: "جزر", quantity: "3 medium", baseQuantity: 3, unit: "pieces", available: false },
      { nameEn: "Zucchini", nameAr: "كوسا", quantity: "2 medium", baseQuantity: 2, unit: "pieces", available: false },
      { nameEn: "Potato", nameAr: "بطاطس", quantity: "2 large", baseQuantity: 2, unit: "pieces", available: false },
      { nameEn: "Chickpeas", nameAr: "حمص", quantity: "1 can", baseQuantity: 400, unit: "g", available: false },
      { nameEn: "Onion", nameAr: "بصل", quantity: "1 large", baseQuantity: 1, unit: "pieces", available: false },
      { nameEn: "Tomato Paste", nameAr: "معجون طماطم", quantity: "2 tbsp", baseQuantity: 2, unit: "tbsp", available: false },
    ],
    instructions: [
      { step: 1, textEn: "Prepare couscous according to package instructions.", textAr: "حضّر الكسكس حسب تعليمات العبوة." },
      { step: 2, textEn: "Sauté onion in olive oil until golden.", textAr: "حمّر البصل في زيت الزيتون حتى يصبح ذهبياً." },
      { step: 3, textEn: "Add vegetables and tomato paste, cook for 5 minutes.", textAr: "أضف الخضار ومعجون الطماطم، واطهِ لمدة 5 دقائق." },
      { step: 4, textEn: "Add water and simmer until vegetables are tender.", textAr: "أضف الماء واتركه يغلي حتى تنضج الخضار." },
      { step: 5, textEn: "Serve couscous with vegetable stew on top.", textAr: "قدّم الكسكس مع يخنة الخضار فوقه." },
    ],
    nutritionPerServing: { calories: 320, protein: 10, carbs: 58, fat: 6 },
    shoppingSuggestions: [],
    substitutions: [],
  },
  {
    id: "5",
    titleEn: "Lentil Soup",
    titleAr: "شوربة العدس",
    cuisineTag: "Middle Eastern",
    countryCode: "EG",
    matchScore: 0,
    estimatedCost: { value: 200, currency: "DZD" },
    prepTimeMinutes: 35,
    difficulty: "easy",
    servings: 6,
    ingredients: [
      { nameEn: "Lentils", nameAr: "عدس", quantity: "2 cups", baseQuantity: 2, unit: "cups", available: false },
      { nameEn: "Onion", nameAr: "بصل", quantity: "1 large", baseQuantity: 1, unit: "pieces", available: false },
      { nameEn: "Carrot", nameAr: "جزر", quantity: "2 medium", baseQuantity: 2, unit: "pieces", available: false },
      { nameEn: "Garlic", nameAr: "ثوم", quantity: "3 cloves", baseQuantity: 3, unit: "cloves", available: false },
      { nameEn: "Cumin", nameAr: "كمون", quantity: "1 tsp", baseQuantity: 1, unit: "tsp", available: false },
      { nameEn: "Lemon", nameAr: "ليمون", quantity: "1 piece", baseQuantity: 1, unit: "pieces", available: false },
    ],
    instructions: [
      { step: 1, textEn: "Wash lentils and set aside.", textAr: "اغسل العدس واتركه جانباً." },
      { step: 2, textEn: "Sauté onion and carrots until soft.", textAr: "حمّر البصل والجزر حتى يلين." },
      { step: 3, textEn: "Add lentils, water, and cumin. Bring to boil.", textAr: "أضف العدس والماء والكمون. اتركه يغلي." },
      { step: 4, textEn: "Simmer for 25 minutes until lentils are soft.", textAr: "اتركه يغلي على نار هادئة لمدة 25 دقيقة حتى يلين العدس." },
      { step: 5, textEn: "Blend until smooth. Serve with lemon wedges.", textAr: "اخلط حتى يصبح ناعماً. قدّم مع شرائح الليمون." },
    ],
    nutritionPerServing: { calories: 190, protein: 13, carbs: 32, fat: 2 },
    shoppingSuggestions: [],
    substitutions: [],
  },
  {
    id: "6",
    titleEn: "Falafel",
    titleAr: "فلافل",
    cuisineTag: "Middle Eastern",
    countryCode: "EG",
    matchScore: 0,
    estimatedCost: { value: 300, currency: "DZD" },
    prepTimeMinutes: 40,
    difficulty: "medium",
    servings: 4,
    ingredients: [
      { nameEn: "Chickpeas", nameAr: "حمص", quantity: "2 cups dried", baseQuantity: 2, unit: "cups", available: false },
      { nameEn: "Onion", nameAr: "بصل", quantity: "1 medium", baseQuantity: 1, unit: "pieces", available: false },
      { nameEn: "Garlic", nameAr: "ثوم", quantity: "4 cloves", baseQuantity: 4, unit: "cloves", available: false },
      { nameEn: "Parsley", nameAr: "بقدونس", quantity: "1 cup", baseQuantity: 1, unit: "cup", available: false },
      { nameEn: "Cilantro", nameAr: "كزبرة", quantity: "1/2 cup", baseQuantity: 0.5, unit: "cup", available: false },
      { nameEn: "Cumin", nameAr: "كمون", quantity: "1 tsp", baseQuantity: 1, unit: "tsp", available: false },
    ],
    instructions: [
      { step: 1, textEn: "Soak chickpeas overnight.", textAr: "انقع الحمص طوال الليل." },
      { step: 2, textEn: "Blend chickpeas with herbs and spices.", textAr: "اخلط الحمص مع الأعشاب والتوابل." },
      { step: 3, textEn: "Form into small patties.", textAr: "شكّل على شكل أقراص صغيرة." },
      { step: 4, textEn: "Fry in hot oil until golden.", textAr: "اقلِ في زيت ساخن حتى يصبح ذهبياً." },
      { step: 5, textEn: "Serve with tahini sauce and pita bread.", textAr: "قدّم مع صلصة الطحينة والخبز العربي." },
    ],
    nutritionPerServing: { calories: 280, protein: 12, carbs: 35, fat: 12 },
    shoppingSuggestions: [],
    substitutions: [],
  },
  {
    id: "7",
    titleEn: "Grilled Chicken with Herbs",
    titleAr: "دجاج مشوي بالأعشاب",
    cuisineTag: "Mediterranean",
    countryCode: "LB",
    matchScore: 0,
    estimatedCost: { value: 600, currency: "DZD" },
    prepTimeMinutes: 50,
    difficulty: "easy",
    servings: 4,
    ingredients: [
      { nameEn: "Chicken", nameAr: "دجاج", quantity: "800g", baseQuantity: 800, unit: "g", available: false },
      { nameEn: "Lemon", nameAr: "ليمون", quantity: "2 pieces", baseQuantity: 2, unit: "pieces", available: false },
      { nameEn: "Garlic", nameAr: "ثوم", quantity: "6 cloves", baseQuantity: 6, unit: "cloves", available: false },
      { nameEn: "Olive Oil", nameAr: "زيت زيتون", quantity: "4 tbsp", baseQuantity: 4, unit: "tbsp", available: false },
      { nameEn: "Parsley", nameAr: "بقدونس", quantity: "1 bunch", baseQuantity: 1, unit: "bunch", available: false },
    ],
    instructions: [
      { step: 1, textEn: "Mix olive oil, lemon juice, garlic, and herbs.", textAr: "اخلط زيت الزيتون وعصير الليمون والثوم والأعشاب." },
      { step: 2, textEn: "Marinate chicken for at least 2 hours.", textAr: "تبّل الدجاج لمدة ساعتين على الأقل." },
      { step: 3, textEn: "Grill chicken until cooked through.", textAr: "اشوِ الدجاج حتى ينضج تماماً." },
      { step: 4, textEn: "Let rest for 5 minutes before serving.", textAr: "اتركه يرتاح لمدة 5 دقائق قبل التقديم." },
    ],
    nutritionPerServing: { calories: 320, protein: 38, carbs: 4, fat: 18 },
    shoppingSuggestions: [],
    substitutions: [],
  },
  {
    id: "8",
    titleEn: "Potato Omelette",
    titleAr: "عجة البطاطس",
    cuisineTag: "Mediterranean",
    countryCode: "DZ",
    matchScore: 0,
    estimatedCost: { value: 180, currency: "DZD" },
    prepTimeMinutes: 25,
    difficulty: "easy",
    servings: 4,
    ingredients: [
      { nameEn: "Eggs", nameAr: "بيض", quantity: "6 pieces", baseQuantity: 6, unit: "pieces", available: false },
      { nameEn: "Potato", nameAr: "بطاطس", quantity: "3 medium", baseQuantity: 3, unit: "pieces", available: false },
      { nameEn: "Onion", nameAr: "بصل", quantity: "1 medium", baseQuantity: 1, unit: "pieces", available: false },
      { nameEn: "Olive Oil", nameAr: "زيت زيتون", quantity: "4 tbsp", baseQuantity: 4, unit: "tbsp", available: false },
      { nameEn: "Salt", nameAr: "ملح", quantity: "to taste", baseQuantity: 1, unit: "tsp", available: false },
    ],
    instructions: [
      { step: 1, textEn: "Slice potatoes and onions thinly.", textAr: "قطّع البطاطس والبصل إلى شرائح رقيقة." },
      { step: 2, textEn: "Fry potatoes and onions until golden.", textAr: "اقلِ البطاطس والبصل حتى يصبحا ذهبيين." },
      { step: 3, textEn: "Beat eggs with salt.", textAr: "اخفق البيض مع الملح." },
      { step: 4, textEn: "Mix eggs with fried potatoes and onions.", textAr: "اخلط البيض مع البطاطس والبصل المقلي." },
      { step: 5, textEn: "Cook in pan, flipping once, until set.", textAr: "اطهِ في المقلاة مع القلب مرة واحدة حتى ينضج." },
    ],
    nutritionPerServing: { calories: 250, protein: 12, carbs: 22, fat: 14 },
    shoppingSuggestions: [],
    substitutions: [],
  },
  {
    id: "9",
    titleEn: "Rice with Vermicelli",
    titleAr: "أرز بالشعيرية",
    cuisineTag: "Middle Eastern",
    countryCode: "SA",
    matchScore: 0,
    estimatedCost: { value: 150, currency: "DZD" },
    prepTimeMinutes: 30,
    difficulty: "easy",
    servings: 4,
    ingredients: [
      { nameEn: "Rice", nameAr: "أرز", quantity: "2 cups", baseQuantity: 2, unit: "cups", available: false },
      { nameEn: "Butter", nameAr: "زبدة", quantity: "2 tbsp", baseQuantity: 2, unit: "tbsp", available: false },
      { nameEn: "Salt", nameAr: "ملح", quantity: "1 tsp", baseQuantity: 1, unit: "tsp", available: false },
    ],
    instructions: [
      { step: 1, textEn: "Toast vermicelli in butter until golden.", textAr: "حمّر الشعيرية في الزبدة حتى تصبح ذهبية." },
      { step: 2, textEn: "Add washed rice and stir.", textAr: "أضف الأرز المغسول وقلّب." },
      { step: 3, textEn: "Add water and salt, bring to boil.", textAr: "أضف الماء والملح واتركه يغلي." },
      { step: 4, textEn: "Reduce heat and simmer until rice is cooked.", textAr: "خفف النار واتركه يغلي حتى ينضج الأرز." },
    ],
    nutritionPerServing: { calories: 280, protein: 5, carbs: 52, fat: 6 },
    shoppingSuggestions: [],
    substitutions: [],
  },
  {
    id: "10",
    titleEn: "Vegetable Soup",
    titleAr: "شوربة الخضار",
    cuisineTag: "Mediterranean",
    countryCode: "DZ",
    matchScore: 0,
    estimatedCost: { value: 200, currency: "DZD" },
    prepTimeMinutes: 35,
    difficulty: "easy",
    servings: 6,
    ingredients: [
      { nameEn: "Carrot", nameAr: "جزر", quantity: "3 medium", baseQuantity: 3, unit: "pieces", available: false },
      { nameEn: "Potato", nameAr: "بطاطس", quantity: "2 large", baseQuantity: 2, unit: "pieces", available: false },
      { nameEn: "Zucchini", nameAr: "كوسا", quantity: "2 medium", baseQuantity: 2, unit: "pieces", available: false },
      { nameEn: "Onion", nameAr: "بصل", quantity: "1 large", baseQuantity: 1, unit: "pieces", available: false },
      { nameEn: "Tomato", nameAr: "طماطم", quantity: "2 large", baseQuantity: 2, unit: "pieces", available: false },
      { nameEn: "Olive Oil", nameAr: "زيت زيتون", quantity: "2 tbsp", baseQuantity: 2, unit: "tbsp", available: false },
    ],
    instructions: [
      { step: 1, textEn: "Chop all vegetables into small cubes.", textAr: "قطّع جميع الخضار إلى مكعبات صغيرة." },
      { step: 2, textEn: "Sauté onion in olive oil.", textAr: "حمّر البصل في زيت الزيتون." },
      { step: 3, textEn: "Add all vegetables and cover with water.", textAr: "أضف جميع الخضار وغطّها بالماء." },
      { step: 4, textEn: "Simmer for 25 minutes until vegetables are tender.", textAr: "اتركها تغلي لمدة 25 دقيقة حتى تنضج الخضار." },
      { step: 5, textEn: "Blend or serve chunky. Season to taste.", textAr: "اخلط أو قدّم مع قطع. تبّل حسب الذوق." },
    ],
    nutritionPerServing: { calories: 120, protein: 3, carbs: 22, fat: 4 },
    shoppingSuggestions: [],
    substitutions: [],
  },
];

function calculateMatchScore(recipe: Recipe, ingredients: Ingredient[]): number {
  const ingredientNames = ingredients.map((i) => i.nameEn.toLowerCase());
  const recipeIngredientNames = recipe.ingredients.map((i) => i.nameEn.toLowerCase());
  
  let matchedCount = 0;
  recipeIngredientNames.forEach((name) => {
    if (ingredientNames.some((iName) => name.includes(iName) || iName.includes(name))) {
      matchedCount++;
    }
  });
  
  return Math.round((matchedCount / recipeIngredientNames.length) * 100);
}

export function findMatchingRecipes(
  ingredients: Ingredient[],
  settings: {
    country?: string;
    budget?: "low" | "medium" | "high";
    dietaryPreferences?: string[];
  } = {}
): Recipe[] {
  if (ingredients.length === 0) return [];

  const ingredientNames = ingredients.map((i) => i.nameEn.toLowerCase());

  const recipesWithScores = localRecipeDatabase.map((recipe) => {
    const matchScore = calculateMatchScore(recipe, ingredients);
    
    const updatedIngredients = recipe.ingredients.map((ing) => ({
      ...ing,
      available: ingredientNames.some(
        (name) => ing.nameEn.toLowerCase().includes(name) || name.includes(ing.nameEn.toLowerCase())
      ),
    }));

    const missingIngredients = updatedIngredients
      .filter((ing) => !ing.available)
      .map((ing) => ({
        nameEn: ing.nameEn,
        nameAr: ing.nameAr,
        estimatedPrice: Math.round(Math.random() * 200 + 50),
        currency: recipe.estimatedCost.currency,
      }));

    return {
      ...recipe,
      matchScore,
      ingredients: updatedIngredients,
      shoppingSuggestions: missingIngredients,
    };
  });

  return recipesWithScores
    .filter((r) => r.matchScore > 0)
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, 10);
}

export function scaleRecipe(recipe: Recipe, newServings: number): Recipe {
  const scaleFactor = newServings / recipe.servings;
  
  return {
    ...recipe,
    servings: newServings,
    ingredients: recipe.ingredients.map((ing) => ({
      ...ing,
      quantity: scaleQuantity(ing.quantity, scaleFactor),
    })),
    nutritionPerServing: recipe.nutritionPerServing,
    estimatedCost: {
      ...recipe.estimatedCost,
      value: Math.round(recipe.estimatedCost.value * scaleFactor),
    },
  };
}

function scaleQuantity(quantity: string, factor: number): string {
  const match = quantity.match(/^([\d.\/]+)\s*(.*)$/);
  if (!match) return quantity;
  
  const numStr = match[1];
  const unit = match[2];
  
  let num: number;
  if (numStr.includes("/")) {
    const [numerator, denominator] = numStr.split("/").map(Number);
    num = numerator / denominator;
  } else {
    num = parseFloat(numStr);
  }
  
  const scaledNum = num * factor;
  const roundedNum = Math.round(scaledNum * 10) / 10;
  
  return `${roundedNum} ${unit}`.trim();
}
