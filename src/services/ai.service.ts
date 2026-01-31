import { Injectable } from '@angular/core';
import { GoogleGenAI, GenerateContentResponse } from '@google/genai';

@Injectable({
  providedIn: 'root'
})
export class AiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env['API_KEY'] || '' });
  }

  async generateAudit(businessName: string, city: string): Promise<string> {
    const prompt = `
      Act as a strict SEO Auditor. 
      Analyze the hypothetical situation for a local business named "${businessName}" in "${city}".
      Generate a short, urgent, 3-point "Visibility Audit" explaining why they might be losing customers.
      Focus on: 1. Google Maps ranking, 2. Mobile website speed/UX, 3. Recent customer reviews.
      Be persuasive. Keep it under 150 words total. Format as HTML with <strong> tags for emphasis.
      Do not include markdown code blocks. Just the raw HTML paragraph content.
    `;

    try {
      const response: GenerateContentResponse = await this.ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });
      return response.text || 'Audit generation failed. Please try again.';
    } catch (error) {
      console.error('AI Error:', error);
      return 'Impossible de générer l\'audit pour le moment. Veuillez vérifier votre connexion.';
    }
  }
}