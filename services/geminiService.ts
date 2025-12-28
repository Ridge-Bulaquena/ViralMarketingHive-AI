
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getGrowthStrategy = async (query: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: query,
      config: {
        systemInstruction: `You are ViralHive AI's Strategic Intelligence Core. 
        You represent an autonomous growth engine with 95 specialized agents. 
        Respond with futuristic, data-driven authority. 
        Focus on how the 95 agents coordinate to replace 2,000 marketers.`,
        temperature: 0.8,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Strategy Error:", error);
    return "Neural uplink interrupted. Automated growth continuing on local cached logic.";
  }
};

export const getMarketInsights = async () => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: "Summarize current high-velocity digital marketing trends into 3 JSON insights.",
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              growth: { type: Type.STRING },
              confidence: { type: Type.NUMBER }
            },
            required: ["title", "growth", "confidence"]
          }
        }
      }
    });
    return JSON.parse(response.text || '[]');
  } catch (error) {
    return [];
  }
};
