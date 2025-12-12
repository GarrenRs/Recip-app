import Constants from "expo-constants";
import { Ingredient, Recipe, IngredientCategory } from "@/lib/types";

const GEMINI_API_KEY = Constants.expoConfig?.extra?.GEMINI_API_KEY || "";
const GEMINI_ENABLED = Constants.expoConfig?.extra?.GEMINI_ENABLED === "true";

const GEMINI_ANALYZE_PROMPT = `You are an expert culinary assistant. The user has provided an image (base64). Analyze the image and return a JSON array of likely ingredients detected. For each ingredient include:
- name (standardized English + Arabic if applicable)
- confidence (0.0-1.0)
- approximate visible quantity descriptor (e.g., "2 eggs", "1 large tomato", "handful of spinach")
- category (vegetable, protein, dairy, spice, grain, condiment, other)

Also correct possible OCR-detected text on packaging and return suggested normalized ingredient names.

Return only valid JSON. Example output:
{
  "ingredients": [
    {"name_en":"egg","name_ar":"بيض","confidence":0.97,"quantity":"2 pieces","category":"protein"},
    ...
  ]
}`;

const GEMINI_RECIPE_PROMPT_TEMPLATE = `You are a recipe generator specialized in [COUNTRY] cuisine. Input:
- ingredients: [INGREDIENTS_LIST]
- budget: {amount: [BUDGET_AMOUNT], currency: "[CURRENCY]"}
- servings: [SERVINGS]
- dietary_preferences: [DIETARY_PREFS]
- time_limit_minutes: 60

Produce JSON with up to 3 ranked recipes. For each recipe include:
- id, title_en, title_ar
- cuisine_tag
- match_score (0-100)
- estimated_cost (value + currency)
- total_prep_time_minutes
- difficulty (easy/medium/hard)
- ingredients_list (name, required_quantity_scaled_for_servings)
- step_by_step_instructions (numbered)
- nutrition_estimate (calories per serving)
- shopping_suggestions (items missing with approximate local price hints)
- substitution_suggestions (for missing ingredients)
Return strict JSON only.`;

export function isGeminiEnabled(): boolean {
  return GEMINI_ENABLED && GEMINI_API_KEY.length > 0;
}

export async function analyzeImageWithGemini(
  imageBase64: string
): Promise<Ingredient[]> {
  if (!isGeminiEnabled()) {
    throw new Error("Gemini API is not enabled. Set GEMINI_ENABLED=true and provide GEMINI_API_KEY.");
  }

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                { text: GEMINI_ANALYZE_PROMPT },
                {
                  inline_data: {
                    mime_type: "image/jpeg",
                    data: imageBase64,
                  },
                },
              ],
            },
          ],
          generationConfig: {
            temperature: 0.4,
            topK: 32,
            topP: 1,
            maxOutputTokens: 2048,
          },
        }),
      }
    );

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Gemini API error: ${error}`);
    }

    const data = await response.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text || "";
    
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error("Failed to parse Gemini response");
    }

    const parsed = JSON.parse(jsonMatch[0]);
    const ingredients = parsed.ingredients || [];

    return ingredients.map((ing: any, index: number) => ({
      id: `gemini-${Date.now()}-${index}`,
      nameEn: ing.name_en || ing.name || "",
      nameAr: ing.name_ar || ing.name_en || "",
      confidence: ing.confidence || 0.8,
      quantity: ing.quantity || "1",
      category: (ing.category as IngredientCategory) || "other",
    }));
  } catch (error) {
    console.error("Gemini analysis error:", error);
    throw error;
  }
}

export async function generateRecipesWithGemini(
  ingredients: Ingredient[],
  context: {
    country: string;
    currency: string;
    budget: string;
    servings: number;
    dietaryPreferences: string[];
  }
): Promise<Recipe[]> {
  if (!isGeminiEnabled()) {
    throw new Error("Gemini API is not enabled. Set GEMINI_ENABLED=true and provide GEMINI_API_KEY.");
  }

  const ingredientsList = ingredients
    .map((i) => `${i.nameEn} (${i.quantity})`)
    .join(", ");

  const prompt = GEMINI_RECIPE_PROMPT_TEMPLATE
    .replace("[COUNTRY]", context.country)
    .replace("[INGREDIENTS_LIST]", ingredientsList)
    .replace("[BUDGET_AMOUNT]", context.budget === "low" ? "200" : context.budget === "high" ? "1000" : "500")
    .replace("[CURRENCY]", context.currency)
    .replace("[SERVINGS]", context.servings.toString())
    .replace("[DIETARY_PREFS]", JSON.stringify(context.dietaryPreferences));

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [{ text: prompt }],
            },
          ],
          generationConfig: {
            temperature: 0.7,
            topK: 40,
            topP: 0.95,
            maxOutputTokens: 4096,
          },
        }),
      }
    );

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Gemini API error: ${error}`);
    }

    const data = await response.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text || "";

    const jsonMatch = text.match(/\{[\s\S]*\}|\[[\s\S]*\]/);
    if (!jsonMatch) {
      throw new Error("Failed to parse Gemini response");
    }

    const parsed = JSON.parse(jsonMatch[0]);
    const recipesData = Array.isArray(parsed) ? parsed : parsed.recipes || [];

    return recipesData.map((r: any) => ({
      id: r.id || `gemini-recipe-${Date.now()}`,
      titleEn: r.title_en || r.title || "",
      titleAr: r.title_ar || r.title_en || "",
      cuisineTag: r.cuisine_tag || "",
      countryCode: context.country,
      matchScore: r.match_score || 50,
      estimatedCost: {
        value: r.estimated_cost?.value || 500,
        currency: r.estimated_cost?.currency || context.currency,
      },
      prepTimeMinutes: r.total_prep_time_minutes || 30,
      difficulty: r.difficulty || "medium",
      servings: context.servings,
      ingredients: (r.ingredients_list || []).map((ing: any, idx: number) => ({
        nameEn: ing.name || ing.name_en || "",
        nameAr: ing.name_ar || ing.name || "",
        quantity: ing.required_quantity_scaled_for_servings || ing.quantity || "1",
        baseQuantity: 1,
        unit: "",
        available: true,
      })),
      instructions: (r.step_by_step_instructions || []).map((step: any, idx: number) => ({
        step: step.step || idx + 1,
        textEn: step.instruction || step.text_en || step,
        textAr: step.text_ar || step.instruction || step,
      })),
      nutritionPerServing: {
        calories: r.nutrition_estimate?.calories || r.calories || 300,
      },
      shoppingSuggestions: (r.shopping_suggestions || []).map((s: any) => ({
        nameEn: s.name || s.item || "",
        nameAr: s.name_ar || s.name || "",
        estimatedPrice: s.approximate_price || s.price || 100,
        currency: context.currency,
      })),
      substitutions: (r.substitution_suggestions || []).map((sub: any) => ({
        original: sub.original || "",
        substitute: sub.substitute || "",
        originalAr: sub.original_ar || sub.original || "",
        substituteAr: sub.substitute_ar || sub.substitute || "",
      })),
    }));
  } catch (error) {
    console.error("Gemini recipe generation error:", error);
    throw error;
  }
}
