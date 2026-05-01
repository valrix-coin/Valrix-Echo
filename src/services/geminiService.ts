import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export interface GenerationResult {
  title: string;
  artist: string;
  genre: string;
}

export async function interpretMusicPrompt(prompt: string): Promise<GenerationResult> {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error('GEMINI_API_KEY is not configured');
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are an AI music producer. Analyze this prompt: "${prompt}". 
      Return a creative Title, Artist Name (can be weird/cool), and a specific Genre for the song it describes.
      Format the output strictly as a JSON object with these keys: title, artist, genre.`,
      config: {
        responseMimeType: "application/json"
      }
    });

    const result = JSON.parse(response.text || '{}');
    return {
      title: result.title || 'Untitled Creation',
      artist: result.artist || 'Echo AI',
      genre: result.genre || 'Electronic'
    };
  } catch (error) {
    console.error('Gemini Interpretation Error:', error);
    return {
      title: 'Solar Winds',
      artist: 'Galactic Echo',
      genre: 'Space Ambient'
    };
  }
}
