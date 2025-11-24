import { GoogleGenAI, Type } from "@google/genai";
import { DashboardIntelligence } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const fetchIntelligenceForCategory = async (category: string): Promise<DashboardIntelligence> => {
    const prompt = `
        You are a senior global intelligence analyst.
        Generate 3 critical, high-impact intelligence items for the category: "${category}".
        Focus on recent developments, geopolitical shifts, or major economic trends.
        
        For each item provide:
        - Company or Entity involved
        - Details of the event
        - Strategic Implication (Why it matters)
        - Source (Name of a credible news outlet)
        - URL (A plausible URL for the source)

        Return valid JSON.
    `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: 'application/json',
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        category: { type: Type.STRING },
                        items: {
                            type: Type.ARRAY,
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    company: { type: Type.STRING },
                                    details: { type: Type.STRING },
                                    implication: { type: Type.STRING },
                                    source: { type: Type.STRING },
                                    url: { type: Type.STRING },
                                }
                            }
                        }
                    }
                }
            }
        });

        const text = response.text;
        if (!text) throw new Error("No data returned");
        
        const data = JSON.parse(text);
        // Ensure category matches requested
        data.category = category; 
        return data as DashboardIntelligence;

    } catch (error) {
        console.error("Error fetching intelligence:", error);
        return {
            category,
            items: []
        };
    }
};