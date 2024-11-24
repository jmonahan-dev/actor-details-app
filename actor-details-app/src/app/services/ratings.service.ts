import { Injectable } from '@angular/core';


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

  constructor() { }
}
