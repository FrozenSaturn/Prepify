import { GoogleGenerativeAI } from "@google/generative-ai";

/**
 * Gemini AI client wrapper
 * Provides a simple interface to interact with Google's Gemini AI
 */
export class GeminiClient {
  private genAI: GoogleGenerativeAI;
  private model: any;

  constructor(apiKey?: string, modelName: string = "gemini-1.5-pro") {
    const key = apiKey || process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY is not configured");
    }
    this.genAI = new GoogleGenerativeAI(key);
    this.model = this.genAI.getGenerativeModel({ model: modelName });
  }

  /**
   * Generate content from a prompt with system instructions
   * This method provides OpenAI-like compatibility for JSON responses
   */
  async generateJSON(params: {
    systemPrompt: string;
    userPrompt: string;
    temperature?: number;
    maxRetries?: number;
  }): Promise<any> {
    const { systemPrompt, userPrompt, temperature = 0.7, maxRetries = 5 } = params;
    
    let lastError: any = null;
    
    for (let attempt = 0; attempt < maxRetries; attempt++) {
      try {
        // Combine system and user prompts for Gemini
        const fullPrompt = `${systemPrompt}\n\n${userPrompt}\n\nIMPORTANT: Respond ONLY with valid JSON. Do not include any markdown formatting, code blocks, or explanations. Just the raw JSON object.`;

        const result = await this.model.generateContent({
          contents: [{ role: "user", parts: [{ text: fullPrompt }] }],
          generationConfig: {
            temperature: temperature,
            topK: 40,
            topP: 0.95,
            maxOutputTokens: 8192,
          },
        });

        const response = await result.response;
        const text = response.text();
        
        // Clean the response to extract JSON
        let cleanedText = text.trim();
        
        // Remove markdown code blocks if present
        if (cleanedText.startsWith("```json")) {
          cleanedText = cleanedText.replace(/```json\n?/g, "").replace(/```\n?$/g, "");
        } else if (cleanedText.startsWith("```")) {
          cleanedText = cleanedText.replace(/```\n?/g, "");
        }
        
        cleanedText = cleanedText.trim();
        
        // Parse and return JSON
        const jsonResponse = JSON.parse(cleanedText);
        return jsonResponse;
      } catch (error) {
        lastError = error;
        console.error(`Gemini API attempt ${attempt + 1} failed:`, error);
        
        // Wait before retrying (exponential backoff)
        if (attempt < maxRetries - 1) {
          await new Promise(resolve => setTimeout(resolve, Math.pow(2, attempt) * 1000));
        }
      }
    }
    
    // If all retries failed, throw the last error
    throw lastError;
  }

  /**
   * Generate text content (non-JSON)
   */
  async generateText(params: {
    systemPrompt: string;
    userPrompt: string;
    temperature?: number;
  }): Promise<string> {
    const { systemPrompt, userPrompt, temperature = 0.7 } = params;
    
    const fullPrompt = `${systemPrompt}\n\n${userPrompt}`;

    const result = await this.model.generateContent({
      contents: [{ role: "user", parts: [{ text: fullPrompt }] }],
      generationConfig: {
        temperature: temperature,
        topK: 40,
        topP: 0.95,
        maxOutputTokens: 8192,
      },
    });

    const response = await result.response;
    return response.text();
  }
}

/**
 * Helper function to create a Gemini client instance
 */
export function createGeminiClient(apiKey?: string, modelName?: string): GeminiClient {
  return new GeminiClient(apiKey, modelName);
}

