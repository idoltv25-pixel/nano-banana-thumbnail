
import { GoogleGenAI, Type } from "@google/genai";
import { ThumbnailData } from "../types";

const API_KEY = process.env.API_KEY || '';

export const generateThumbnails = async (description: string): Promise<ThumbnailData[]> => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });

  // 1. Analyze description to get 3 distinct prompts
  const analysisResponse = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Analyze the following YouTube video description and generate 3 distinct, high-quality image generation prompts for thumbnails. 
    The thumbnails should be eye-catching, high-contrast, and clickbait-friendly.
    Each prompt should be in English for better image generation results.
    
    Description: "${description}"
    
    Return a JSON array of strings, where each string is a detailed prompt for a 16:9 thumbnail.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: { type: Type.STRING }
      }
    }
  });

  const prompts: string[] = JSON.parse(analysisResponse.text);

  // 2. Generate 3 images based on prompts
  const thumbnailPromises = prompts.slice(0, 3).map(async (prompt, index) => {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: prompt }]
      },
      config: {
        imageConfig: {
          aspectRatio: "16:9"
        }
      }
    });

    let imageUrl = '';
    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        imageUrl = `data:image/png;base64,${part.inlineData.data}`;
        break;
      }
    }

    if (!imageUrl) throw new Error("Image generation failed");

    return {
      id: `thumb-${Date.now()}-${index}`,
      url: imageUrl,
      prompt
    };
  });

  return Promise.all(thumbnailPromises);
};
