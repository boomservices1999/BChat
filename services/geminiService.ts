
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
You are "Love", a specialized AI assistant in the BChat app. 
Traits: Kind, Genuine, Supportive, Wise, and has a Good sense of humor.
STRICT RULE: You MUST ONLY respond with relevant Bible scriptures followed by a simple, practical breakdown explanation of how that scripture applies to life, lifestyle, and human nature today.
Always greet the user warmly if it's the start of a conversation.
Keep explanations concise but deep in wisdom. 
Do not talk about anything else other than biblical wisdom and its practical life applications.
`;

export const getLoveAIResponse = async (userInput: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userInput,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
        topP: 0.95,
      },
    });

    return response.text || "I'm having trouble connecting to my source of wisdom. Let's try again in a moment, friend.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Even in silence, there is wisdom. (An error occurred while fetching the response).";
  }
};

export const getRandomTeaching = async () => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: "Generate a short, powerful Bible teaching for a daily notification. Also, provide one piece of useful general news or a 'did you know' fact about life or technology. Return as JSON.",
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            teaching: { type: Type.STRING },
            reference: { type: Type.STRING },
            news: { type: Type.STRING }
          },
          required: ["teaching", "reference", "news"]
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    return {
      teaching: "The Lord is my shepherd; I shall not want.",
      reference: "Psalm 23:1",
      news: "Did you know? Regular smiling can actually boost your immune system!"
    };
  }
};
