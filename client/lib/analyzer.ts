import { Ingredient, IngredientCategory } from "@/lib/types";

const mockIngredientDatabase: Array<{
  nameEn: string;
  nameAr: string;
  category: IngredientCategory;
  commonQuantity: string;
}> = [
  { nameEn: "Tomato", nameAr: "طماطم", category: "vegetable", commonQuantity: "2 pieces" },
  { nameEn: "Onion", nameAr: "بصل", category: "vegetable", commonQuantity: "1 large" },
  { nameEn: "Garlic", nameAr: "ثوم", category: "spice", commonQuantity: "4 cloves" },
  { nameEn: "Potato", nameAr: "بطاطس", category: "vegetable", commonQuantity: "3 medium" },
  { nameEn: "Carrot", nameAr: "جزر", category: "vegetable", commonQuantity: "2 medium" },
  { nameEn: "Chicken", nameAr: "دجاج", category: "protein", commonQuantity: "500g" },
  { nameEn: "Beef", nameAr: "لحم بقري", category: "protein", commonQuantity: "400g" },
  { nameEn: "Lamb", nameAr: "لحم ضأن", category: "protein", commonQuantity: "400g" },
  { nameEn: "Eggs", nameAr: "بيض", category: "protein", commonQuantity: "4 pieces" },
  { nameEn: "Rice", nameAr: "أرز", category: "grain", commonQuantity: "2 cups" },
  { nameEn: "Pasta", nameAr: "معكرونة", category: "grain", commonQuantity: "250g" },
  { nameEn: "Bread", nameAr: "خبز", category: "grain", commonQuantity: "1 loaf" },
  { nameEn: "Milk", nameAr: "حليب", category: "dairy", commonQuantity: "500ml" },
  { nameEn: "Cheese", nameAr: "جبن", category: "dairy", commonQuantity: "200g" },
  { nameEn: "Yogurt", nameAr: "زبادي", category: "dairy", commonQuantity: "250g" },
  { nameEn: "Butter", nameAr: "زبدة", category: "dairy", commonQuantity: "100g" },
  { nameEn: "Olive Oil", nameAr: "زيت زيتون", category: "condiment", commonQuantity: "3 tbsp" },
  { nameEn: "Salt", nameAr: "ملح", category: "spice", commonQuantity: "to taste" },
  { nameEn: "Black Pepper", nameAr: "فلفل أسود", category: "spice", commonQuantity: "1/2 tsp" },
  { nameEn: "Cumin", nameAr: "كمون", category: "spice", commonQuantity: "1 tsp" },
  { nameEn: "Paprika", nameAr: "بابريكا", category: "spice", commonQuantity: "1 tsp" },
  { nameEn: "Cinnamon", nameAr: "قرفة", category: "spice", commonQuantity: "1/2 tsp" },
  { nameEn: "Parsley", nameAr: "بقدونس", category: "vegetable", commonQuantity: "1 bunch" },
  { nameEn: "Cilantro", nameAr: "كزبرة", category: "vegetable", commonQuantity: "1 bunch" },
  { nameEn: "Mint", nameAr: "نعناع", category: "vegetable", commonQuantity: "1 bunch" },
  { nameEn: "Lemon", nameAr: "ليمون", category: "fruit", commonQuantity: "2 pieces" },
  { nameEn: "Orange", nameAr: "برتقال", category: "fruit", commonQuantity: "2 pieces" },
  { nameEn: "Apple", nameAr: "تفاح", category: "fruit", commonQuantity: "2 pieces" },
  { nameEn: "Bell Pepper", nameAr: "فلفل رومي", category: "vegetable", commonQuantity: "2 pieces" },
  { nameEn: "Cucumber", nameAr: "خيار", category: "vegetable", commonQuantity: "2 pieces" },
  { nameEn: "Zucchini", nameAr: "كوسا", category: "vegetable", commonQuantity: "2 medium" },
  { nameEn: "Eggplant", nameAr: "باذنجان", category: "vegetable", commonQuantity: "1 large" },
  { nameEn: "Chickpeas", nameAr: "حمص", category: "protein", commonQuantity: "1 can" },
  { nameEn: "Lentils", nameAr: "عدس", category: "protein", commonQuantity: "1 cup" },
  { nameEn: "Tahini", nameAr: "طحينة", category: "condiment", commonQuantity: "2 tbsp" },
  { nameEn: "Tomato Paste", nameAr: "معجون طماطم", category: "condiment", commonQuantity: "2 tbsp" },
  { nameEn: "Flour", nameAr: "دقيق", category: "grain", commonQuantity: "2 cups" },
  { nameEn: "Sugar", nameAr: "سكر", category: "condiment", commonQuantity: "1 cup" },
  { nameEn: "Honey", nameAr: "عسل", category: "condiment", commonQuantity: "2 tbsp" },
  { nameEn: "Fish", nameAr: "سمك", category: "protein", commonQuantity: "500g" },
];

function generateId(): string {
  return Math.random().toString(36).substring(2, 15);
}

export async function analyzeImageLocal(imageUri: string): Promise<Ingredient[]> {
  await new Promise((resolve) => setTimeout(resolve, 1500));

  const numIngredients = Math.floor(Math.random() * 5) + 3;
  const shuffled = [...mockIngredientDatabase].sort(() => 0.5 - Math.random());
  const selected = shuffled.slice(0, numIngredients);

  return selected.map((item) => ({
    id: generateId(),
    nameEn: item.nameEn,
    nameAr: item.nameAr,
    confidence: 0.7 + Math.random() * 0.28,
    quantity: item.commonQuantity,
    category: item.category,
  }));
}

export function createIngredient(
  nameEn: string,
  nameAr: string,
  category: IngredientCategory = "other",
  quantity: string = "1"
): Ingredient {
  return {
    id: generateId(),
    nameEn,
    nameAr,
    confidence: 1.0,
    quantity,
    category,
  };
}

export const ingredientSuggestions = mockIngredientDatabase.map((item) => ({
  nameEn: item.nameEn,
  nameAr: item.nameAr,
  category: item.category,
}));
