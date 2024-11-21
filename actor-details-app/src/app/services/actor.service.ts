import { Injectable } from '@angular/core';
import { Actor } from '../models/actor.interface';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ActorService {

  private mockActors: Actor[] = [
    {
      id: '1',
      name: 'Tom Hanks',
      biography: 'American actor and filmmaker...',
      birthDate: '1956-07-09',
      imageUrl: 'https://example.com/tom-hanks.jpg',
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
    }
  ];
    
  getActors(): Observable<Actor[]> {
    return of(this.mockActors);
  }

  getActorById(id: string): Observable<Actor | undefined> {
    return of(this.mockActors.find(actor => actor.id === id));
  }

  searchActors(query: string): Observable<Actor[]> {
    return of(this.mockActors.filter(actor => 
      actor.name.toLowerCase().includes(query.toLowerCase())
    ));
  }

  constructor() { }

}

