// This service handles the ratings for actors, including adding and retrieving ratings from Firebase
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

  // Add a new rating to the Firebase collection
  // This method takes a Rating object as a parameter and adds it to the 'ratings' collection in Firebase.
  // It also sets the current date as the rating date.
  async addRating(rating: Rating): Promise<void> {
    try {
      const ratingCollection = collection(this.firebaseService.db, 'ratings');
      await addDoc(ratingCollection, {
        ...rating,
        date: new Date()
      });
    } catch (error) {
      console.error('Error adding rating:', error);
      throw error;
    }
  }

  // Retrieve all ratings for a specific actor
  // This method takes an actorId as a parameter and retrieves all ratings for that actor from the 'ratings' collection in Firebase.
  // It orders the ratings by date in descending order.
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

  // Calculate the average rating for a specific actor
  // This method takes an actorId as a parameter and calculates the average rating for that actor.
  // It retrieves all ratings for the actor and calculates the average rating.
  async getAverageRating(actorId: string): Promise<number> {
    const ratings = await this.getRatingsForActor(actorId);
    if (ratings.length === 0) return 0;
    const sum = ratings.reduce((acc, curr) => acc + curr.rating, 0);
    return sum / ratings.length;
  }
}
