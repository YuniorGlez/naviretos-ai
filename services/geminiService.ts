import { GameConfig, Feedback, Challenge, Category } from "../types";

export async function generateChallenges(
  config: GameConfig,
  feedbackHistory: Feedback[],
  previousTexts: string[] = []
): Promise<Challenge[]> {
  try {
    const response = await fetch("/api/gemini", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        config,
        feedbackHistory,
        previousTexts,
      }),
    });

    if (!response.ok) {
      throw new Error("Failed to fetch challenges");
    }

    return await response.json();
  } catch (error) {
    console.error("Error generating challenges:", error);
    const fallbackCat = config.categories[0] || Category.Christmas;
    return [
      {
        id: `err-${Math.random()}`,
        text: "Cuenta un chiste navideño tan malo que alguien tenga que beber por no reírse.",
        category: fallbackCat,
        punishmentSuggestion: "Haz 10 saltos de estrella."
      },
      {
        id: `err-${Math.random()}`,
        text: "Imita el sonido de un corcho de champán al saltar.",
        category: fallbackCat,
        punishmentSuggestion: "Bebe un trago de agua."
      },
      {
        id: `err-${Math.random()}`,
        text: "Dinos qué es lo primero que harías si te tocara la lotería de Navidad.",
        category: fallbackCat,
        punishmentSuggestion: "Imita a un pavo real."
      }
    ];
  }
}