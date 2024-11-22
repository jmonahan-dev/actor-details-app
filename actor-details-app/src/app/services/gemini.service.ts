import { Injectable } from '@angular/core';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class GeminiService {
  private genAI = new GoogleGenerativeAI(environment.apiKey);

  async getActorInsights(actorName: string): Promise<string> {
    const model = this.genAI.getGenerativeModel({ model: "gemini-pro" });

    const prompt = `Give me 3 interesting professional insights about ${actorName}. Focus on their acting career highlights, awards, and notable performances. Format as bullet points.`;
 

    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  }

  constructor() { }
}
