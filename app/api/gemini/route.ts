import { GoogleGenAI, Type } from "@google/genai";
import { GameConfig, Feedback, Challenge, Category, GameMode } from "../../../types";
import { NextRequest, NextResponse } from "next/server";

const apiKey = process.env.GEMINI_API_KEY;
const ai = new GoogleGenAI({ apiKey: apiKey || "" });

export async function POST(req: NextRequest) {
  if (!apiKey) {
    return NextResponse.json({ error: "GEMINI_API_KEY is not set" }, { status: 500 });
  }

  try {
    const { config, feedbackHistory, previousTexts } = await req.json();

    const categoriesStr = config.categories.join(", ");
    
    const likedThemes = feedbackHistory.filter((f: Feedback) => f.liked).map((f: Feedback) => f.text);
    const dislikedThemes = feedbackHistory.filter((f: Feedback) => !f.liked).map((f: Feedback) => f.text);
    
    const feedbackContext = feedbackHistory.length > 0 
      ? `HISTORIAL RECIENTE (Lo que les gusta/no gusta):
         - Aciertos: ${likedThemes.slice(-3).join(" | ")}
         - Errores: ${dislikedThemes.slice(-3).join(" | ")}`
      : "Es el inicio de la partida.";

    const historyContext = previousTexts.length > 0
      ? `REGLA DE UNICIDAD ABSOLUTA: No repitas NINGUNO de los siguientes retos que ya han salido:
         [${previousTexts.join(" | ")}]`
      : "";

    const intensityGuide = `
      ESCALA DE INTENSIDAD (Nivel actual: ${config.intensity}/10):
      - Niveles 1-4: Muy suave. Retos verbales, bromas ligeras, "quién es más probable que". Cero contacto físico.
      - Niveles 5-6 (POR DEFECTO): Tensión juguetona. Preguntas curiosas, retos de miradas, susurros o proximidad cercana. NUNCA pedir besos o contacto íntimo todavía.
      - Niveles 7-8: Atrevido. Contacto físico leve (abrazos, dar la mano, masajes en los hbros). Preguntas más profundas.
      - Niveles 9-10: Extremo. Solo aquí se permiten retos de besos o contacto físico íntimo, siempre bajo consentimiento.
    `;

    let modeInstruction = "";
    switch(config.mode) {
      case GameMode.Copas:
        modeInstruction = "Enfócate en dinámicas festivas con bebidas. Brindis creativos y juegos rápidos.";
        break;
      case GameMode.Familiar:
        modeInstruction = "Fomenta la unión familiar. Recuerdos compartidos y retos que un niño y un abuelo puedan hacer juntos.";
        break;
      case GameMode.Picante:
        modeInstruction = "Céntrate en la química y la seducción. Pero ojo, NO asumas que son pareja; pueden ser desconocidos ligando o amigos con tensión.";
        break;
      default:
        modeInstruction = "Espíritu festivo y alegre.";
    }

    const prompt = `
      Eres el Maestro de Ceremonias de una fiesta. Genera 3 retos para un grupo de ${config.participants} personas.
      
      CONFIGURACIÓN:
      - Modo: ${config.mode}
      - Categorías activas: ${categoriesStr}
      - Intensidad: ${config.intensity}/10
      
      ${intensityGuide}
      ${modeInstruction}
      ${feedbackContext}
      ${historyContext}
      
      REGLA SOBRE 'PICANTÓN': No des por hecho que los jugadores son pareja. Los retos deben funcionar para personas que se están conociendo o tienen un 'crush'. No fuerces intimidad física si el nivel es inferior a 8.
      
      REGLAS DE FORMATO:
      1. Responde SOLO con un array JSON de 3 objetos.
      2. Usa lenguaje natural, divertido y festivo.
      3. Cada reto debe tener un 'text', un 'id', la 'category' y una 'punishmentSuggestion'.
      4. Usa términos navideños para la ambientación.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              text: { type: Type.STRING },
              category: { type: Type.STRING },
              punishmentSuggestion: { type: Type.STRING }
            },
            required: ["id", "text", "category", "punishmentSuggestion"]
          }
        }
      }
    });

    const jsonStr = response.text?.trim();
    if (!jsonStr) {
      throw new Error("No text returned from Gemini");
    }
    return NextResponse.json(JSON.parse(jsonStr));
  } catch (error) {
    console.error("Error generating challenges:", error);
    return NextResponse.json({ error: "Failed to generate challenges" }, { status: 500 });
  }
}