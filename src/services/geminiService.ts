import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function askAI(prompt: string, context?: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: context ? `${context}\n\nUser: ${prompt}` : prompt,
      config: {
        systemInstruction: `You are the Study Fuse AI, an elite tutor for medical and university students. 
        Your tone is intelligent, academic, motivational, and futuristic. 
        Focus on simplifying complex concepts (FSC, MDCAT, MBBS level). 
        Use clear structure, analogies, and encouragement.`,
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having a bit of a brain fog right now. Could you try asking that again?";
  }
}

export async function summarizeConversation(history: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Summarize the following conversation context briefly, highlighting the main topics and any specific information shared. Keep it under 150 words.\n\nConversation:\n${history}`,
      config: {
        systemInstruction: "You are a specialized summarization engine. Distill conversations into concise, relevant summaries for continuing the AI tutor session.",
      }
    });
    return response.text;
  } catch (error) {
    console.error("Summarization Error:", error);
    return "";
  }
}

export async function generateQuiz(topic: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Generate 5 high-quality multiple choice questions about: ${topic}. 
      Include 4 options for each and clearly mark the correct answer. 
      Format as JSON with keys: [{question, options: [], correctIndex}].`,
      config: {
        responseMimeType: "application/json",
      }
    });
    return JSON.parse(response.text);
  } catch (error) {
    console.error("Quiz Gen Error:", error);
    return [];
  }
}
