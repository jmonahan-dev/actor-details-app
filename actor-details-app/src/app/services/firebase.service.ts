import { Injectable } from '@angular/core';
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc } from 'firebase/firestore';
import { environment } from '../../environments/environment';
import { Actor } from '../models/actor.interface';

@Injectable({
  providedIn: 'root'
})
export class FirebaseService {
  private app = initializeApp(environment.firebaseConfig);
  private db = getFirestore(this.app);

  constructor() { }

  async addActor(actor: Actor): Promise<string> {
    const docRef = await addDoc(collection(this.db, 'actors'), actor);
    return docRef.id;
  }

  async getActors(): Promise<Actor[]> {
    
  }
}
