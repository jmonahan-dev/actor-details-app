// Service for managing local storage of actor data using Capacitor Preferences
import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';
import { Actor } from '../models/actor.interface';

@Injectable({
  providedIn: 'root'
})
export class StorageService {
  // Save array of actors to local storage
  async saveActors(actors: Actor[]) {
    await Preferences.set({
      key: 'actors',
      value: JSON.stringify(actors)
    });
  }

  // Retrieve actors from local storage
  async getActors(): Promise<Actor[]> { 
    const { value } = await Preferences.get({ key: 'actors' });
    return value ? JSON.parse(value) : [];
  }

  // Save AI-generated insights for a specific actor
  async saveAiInsights(actorId: string, insights: string) {
    await Preferences.set({
      key: `insights_${actorId}`,
      value: insights
    });
  }

  // Retrieve AI insights for a specific actor
  async getAiInsights(actorId: string): Promise<string | null> {
    const { value } = await Preferences.get({ key: `insights_${actorId}` });
    return value;
  }

  constructor() { }
}
