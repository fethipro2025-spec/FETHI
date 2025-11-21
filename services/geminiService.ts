import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SAFETY_SYSTEM_INSTRUCTION = `
Tu es "SécuBot", un expert en sécurité industrielle spécialisé pour SOTUCHOC, une grande usine de chocolaterie et confiserie en Tunisie.
Tes domaines d'expertise incluent :
1. Normes d'hygiène alimentaire (HACCP, ISO 22000).
2. Sécurité des machines (broyeurs, conches, tunnels de refroidissement).
3. Risques d'incendie (poussière de cacao, sucre).
4. Ergonomie et gestion des équipes.

Tes réponses doivent être professionnelles, concises et orientées vers l'action.
Si un utilisateur signale un incident, analyse la gravité et propose 3 actions immédiates.
Formatte tes réponses proprement, en utilisant du Markdown si nécessaire.
`;

export const analyzeIncident = async (description: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Analyse ce rapport d'incident potentiel à l'usine SOTUCHOC et donne des recommandations de sécurité immédiates : "${description}"`,
      config: {
        systemInstruction: SAFETY_SYSTEM_INSTRUCTION,
        temperature: 0.4, // Low temperature for more factual responses
      }
    });
    return response.text || "Analyse indisponible pour le moment.";
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return "Erreur lors de l'analyse de l'incident. Veuillez vérifier votre connexion ou réessayer.";
  }
};

export const askSafetyAssistant = async (question: string, context?: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Contexte actuel de l'usine (si applicable): ${context || 'N/A'}. \n\nQuestion de l'utilisateur: "${question}"`,
      config: {
        systemInstruction: SAFETY_SYSTEM_INSTRUCTION,
      }
    });
    return response.text || "Je n'ai pas pu générer de réponse.";
  } catch (error) {
    console.error("Gemini Chat Error:", error);
    return "Désolé, je rencontre des difficultés techniques pour répondre à votre question de sécurité.";
  }
};