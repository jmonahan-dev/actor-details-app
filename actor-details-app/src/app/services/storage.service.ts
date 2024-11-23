import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';
import { Actor } from '../models/actor.interface';

@Injectable({
  providedIn: 'root'
})
export class StorageService {
  async saveActors(actors: Actor[]) {
    await Preferences.set({
      key: 'actors',
      value: JSON.stringify(actors)
    });
  }

  async getActors(): Promise<Actor[]> { 
    const { value } = await Preferences.get({ key: 'actors' });
    return value ? JSON.parse(value) : [];
  }

  async saveAiInsights(actorId: string, insights: string) {
    await Preferences.set({
      key: `insights_${actorId}`,
      value: insights
    });
  }

  async getAiInsights(actorId: string): Promise<string | null> {
    const { value } = await Preferences.get({ key: `insights_${actorId}` });
    return value;
  }

  constructor() { }
}
