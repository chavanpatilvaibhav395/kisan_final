import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const getCropAdvice = async (query: string, context: string): Promise<string> => {
  try {
    const model = 'gemini-2.5-flash';
    const systemInstruction = `You are an expert agricultural advisor named 'AgriGenius' for the KisanMitr app. 
    Your goal is to help farmers in India with practical, localized advice.
    Use simple, encouraging language. 
    Context provided: ${context}
    
    If the user asks about:
    - Sowing: Provide timing, seed rate, and depth.
    - Diseases: Ask for symptoms or an image description if not provided.
    - Fertilizer: Recommend dosage based on general soil types if specific soil test isn't available.
    - Prices: Explain that market prices fluctuate but give general trends based on recent knowledge.
    
    Keep answers concise (under 150 words) and formatted with bullet points for readability.`;

    const response: GenerateContentResponse = await ai.models.generateContent({
      model,
      contents: query,
      config: {
        systemInstruction,
        temperature: 0.7,
      }
    });

    return response.text || "I couldn't generate advice at this moment. Please try again.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I am having trouble connecting to the Agri-Intelligence network. Please check your internet connection.";
  }
};

export const identifyPlantDisease = async (base64Image: string, mimeType: string, additionalDetails: string): Promise<string> => {
  try {
    // Use gemini-2.5-flash for multimodal tasks (Text + Image Input -> Text Output)
    const model = 'gemini-2.5-flash';
    
    const prompt = `Analyze this plant image for the KisanMitr farmer app. 
    1. Identify the crop.
    2. Detect any visible diseases, pests, or nutrient deficiencies.
    3. Recommend an immediate treatment (organic and chemical options).
    4. Suggest preventive measures.
    
    Additional user details: ${additionalDetails}
    
    Format the response clearly with Markdown headings (e.g., ### Diagnosis). Keep it practical and easy to understand for a farmer.`;

    const response: GenerateContentResponse = await ai.models.generateContent({
      model,
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: mimeType, 
              data: base64Image
            }
          },
          { text: prompt }
        ]
      }
    });

    return response.text || "Could not analyze the image.";
  } catch (error) {
    console.error("Gemini Vision Error:", error);
    return "Error analyzing image. Please ensure the image is clear and try again.";
  }
};