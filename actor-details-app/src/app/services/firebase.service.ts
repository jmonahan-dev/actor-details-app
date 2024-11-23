import { Injectable } from '@angular/core';
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, getDocs, getDoc, doc, updateDoc, deleteDoc, query, where } from 'firebase/firestore';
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
    const querySnapshot = await getDocs(collection(this.db, 'actors'));
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Actor));
  }

  async getActorById(id: string): Promise<Actor | null> {
    const docRef = doc(this.db, 'actors', id);
    const docSnap = await getDoc(docRef);
    return docSnap.exists() ? { id: docSnap.id, ...docSnap.data() } as Actor : null;

  }

  async updateActor(id: string, actor: Partial<Actor>): Promise<void> {
    const docRef = doc(this.db, 'actors', id);
    await updateDoc(docRef, actor);
  }

  async deleteActor(id: string): Promise<void> {
    await deleteDoc(doc(this.db, 'actors', id));
  }

  async searchActors(searchTerm: string): Promise<Actor[]> {
    const q = query(
      collection(this.db, 'actors'),
      where('name', '>=', searchTerm),
      where('name', '<=', searchTerm + '\uf8ff')
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Actor));

  }

  // New initialization method
  async addInitialActors() {
    const actorsCollection = collection(this.db, 'actors');

    const initialActors = [
      {
        name: 'Tom Hanks',
        biography: 'American actor and filmmaker, known for both comedic and dramatic roles.',
        birthDate: '1956-07-09',
        imageUrl: 'assets/images/actors/TomHanks.jpg',
        movies: [
          { id: '1', title: 'Forrest Gump', year: 1994, role: 'Forrest Gump' },
          { id: '2', title: 'Cast Away', year: 2000, role: 'Chuck Noland' }
        ],
        awards: [
          { name: 'Academy Award', year: 1994, category: 'Best Actor' }
        ],
        socialMedia: {
          twitter: '@tomhanks',
          instagram: '@tomhanks'
        }
      },
      {
        id: '2',
        name: 'Tom Hardy',
        biography: 'British actor known for intense character portrayals',
        birthDate: '1977-09-15',
        imageUrl: 'assets/images/actors/TomHardy.jpg',
        movies: [
          { id: '3', title: 'Mad Max: Fury Road', year: 2015, role: 'Max Rockatansky' },
          { id: '4', title: 'The Dark Knight Rises', year: 2012, role: 'Bane' },
          { id: '5', title: 'Inception', year: 2010, role: 'Eames' },
          { id: '6', title: 'Warrior', year: 2011, role: 'Tommy Conlon' }
        ],
        awards: [
          { name: 'Academy Award Nomination', year: 2016, category: 'Best Supporting Actor' }
        ],
        socialMedia: {
          twitter: '@tomhardy',
          instagram: '@tomhardy'
        }
      }
    ];

    // Check if actors already exist
    const existingActors = await this.getActors();
    if (existingActors.length === 0) {
      for (const actor of initialActors) {
        try {
          await addDoc(actorsCollection, actor);
          console.log(`Added actor: ${actor.name}`);
        } catch (e) {
          console.error(`Error adding actor ${actor.name}:`, e);
        }
      }
      console.log('Initial actors added to database');
    } else {
      console.log('Database already contains actors');
    }
  
  }

}
