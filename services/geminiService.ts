
import { GoogleGenAI, Type } from "@google/genai";

export const generateDescription = async (details: string, imageBase64?: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const model = imageBase64 ? 'gemini-2.5-flash-image' : 'gemini-3-flash-preview';
  const base64Data = imageBase64?.split(',').pop();

  const prompt = `Act as a real estate copywriter. Write a catchy, professional, and inviting room rental description based on these details: ${details}. 
  Mention the benefits of the location and atmosphere. Keep it under 150 words.`;

  const contents: any = base64Data 
    ? { parts: [{ inlineData: { mimeType: 'image/jpeg', data: base64Data } }, { text: prompt }] }
    : prompt;

  try {
    const response = await ai.models.generateContent({ model, contents });
    return response.text;
  } catch (error) {
    console.error("Gemini description error:", error);
    return "Error generating description.";
  }
};

export const suggestPrice = async (location: string, roomType: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Estimate a reasonable monthly rent range in INR for a ${roomType} room in ${location}. Return ONLY a JSON object with 'min', 'max', and 'currency' fields.`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            min: { type: Type.NUMBER },
            max: { type: Type.NUMBER },
            currency: { type: Type.STRING }
          },
          required: ['min', 'max', 'currency']
        }
      }
    });
    return JSON.parse(response.text || '{}');
  } catch (error) {
    return null;
  }
};

export const getMapLocation = async (location: string, lat?: number, lng?: number) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Find the Google Maps location and significant nearby places (like Metros, Hospitals, Parks) for: "${location}". Focus on providing the direct map link and short details.`,
      config: {
        tools: [{ googleMaps: {} }],
        toolConfig: {
          retrievalConfig: {
            ...(lat && lng ? { latLng: { latitude: lat, longitude: lng } } : {})
          }
        }
      },
    });

    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const mapsLinks = chunks
      .filter((c: any) => c.maps)
      .map((c: any) => ({
        title: c.maps.title,
        uri: c.maps.uri
      }));

    return {
      text: response.text,
      mainUri: mapsLinks[0]?.uri || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location)}`,
      nearby: mapsLinks.slice(1)
    };
  } catch (error) {
    console.error("Gemini Maps error:", error);
    return null;
  }
};
