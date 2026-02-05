
import { GoogleGenAI, Type } from "@google/genai";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async analyzeScene(imageData: string): Promise<{ suggestion: string; exposure: number; focusMode: string }> {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: {
          parts: [
            { inlineData: { mimeType: 'image/jpeg', data: imageData.split(',')[1] } },
            { text: "Analyze this camera frame. Suggest the best exposure offset and focus mode for a professional broadcast. Return JSON format." }
          ]
        },
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              suggestion: { type: Type.STRING },
              exposure: { type: Type.NUMBER },
              focusMode: { type: Type.STRING }
            },
            required: ["suggestion", "exposure", "focusMode"]
          }
        }
      });

      return JSON.parse(response.text);
    } catch (error) {
      console.error("Gemini analysis failed", error);
      return { suggestion: "Auto settings recommended", exposure: 0, focusMode: "auto" };
    }
  }
}
