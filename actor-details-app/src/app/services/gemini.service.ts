// This service interacts with Google Generative AI to get insights about actors
import { Injectable } from '@angular/core';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class GeminiService {
  private genAI = new GoogleGenerativeAI(environment.apiKey);

  // Get AI-generated insights about an actor
  async getActorInsights(actorName: string): Promise<string> {
    // Retrieve the generative model from Google Generative AI
    const model = this.genAI.getGenerativeModel({ model: "gemini-pro" });

    // Create a prompt to get insights about the actor
    const prompt = `Give me 3 interesting professional insights about ${actorName}. Focus on their acting career highlights, awards, and notable performances. Format as bullet points.`;

    // Generate content based on the prompt
    const result = await model.generateContent(prompt);
    const response = await result.response;
    // Return the generated text response
    return response.text();
  }

  constructor() { }
}
