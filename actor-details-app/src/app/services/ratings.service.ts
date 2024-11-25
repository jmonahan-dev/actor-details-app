import { Injectable } from '@angular/core';
import { FirebaseService } from './firebase.service';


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

  async addRating(rating: Rating): Promise<void> {
  }
}
