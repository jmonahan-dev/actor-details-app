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
  }

}
