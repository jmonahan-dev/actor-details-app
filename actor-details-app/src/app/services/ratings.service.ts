import { Injectable } from '@angular/core';
import { FirebaseService } from './firebase.service';
import { collection, query, where, orderBy, addDoc, getDocs } from 'firebase/firestore';


export interface Rating {
  id?: string;
  actorId: string;
  rating: number;
  comment: string;
  userName: string;
  date: Date;
}

@Injectable({
  providedIn: 'root'
})
export class RatingsService {

  constructor(private firebaseService: FirebaseService) { }

  get db() {
    return this.firebaseService.db;
  }

  async addRating(rating: Rating): Promise<void> {
    try {
      const ratingCollection = collection(this.firebaseService.db, 'ratings');
      await addDoc(ratingCollection, {
        ...rating,
        date: new Date()
      });
      }catch (error) {
        console.error('Error adding rating:', error);
        throw error;
      }
  }

  async getRatingsForActor(actorId: string): Promise<Rating[]> {
    try {
      const q = query(
        collection(this.firebaseService.db, 'ratings'),
        where('actorId', '==', actorId),
        orderBy('date', 'desc')
      );
      const snapshot = await getDocs(q);
        return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Rating));
      } catch (error) {
        console.error('Error getting ratings:', error);
        throw error;
      }
  }

  async getAverageRating(actorId: string): Promise<number> {
    const ratings = await this.getRatingsForActor(actorId);
    if (ratings.length === 0) return 0;
    const sum = ratings.reduce((acc, curr) => acc + curr.rating, 0);
    return sum / ratings.length;
  }
}
