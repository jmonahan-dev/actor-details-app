// This service handles actor data, including fetching from Firebase and local storage
import { Injectable } from '@angular/core';
import { Actor } from '../models/actor.interface';
import { Observable, of, from  } from 'rxjs';
import { StorageService } from './storage.service';
import { FirebaseService } from './firebase.service';
import { tap, catchError, map, switchMap } from 'rxjs/operators';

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
      imageUrl: 'assets/images/actors/TomHanks.jpg',
      genres: ['Action', 'Drama', 'Thriller'],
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
      genres: ['Comedy', 'Drama', 'Action'],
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

  constructor(
    private firebaseService: FirebaseService,
    private storageService: StorageService
  ) { }
    
  // Get all actors, first trying Firebase and falling back to local storage
  getActors(): Observable<Actor[]> {
    return from(this.firebaseService.getActors()).pipe(
      // Save actors to local storage if fetched from Firebase
      tap(actors => this.storageService.saveActors(actors)),
      catchError(() => {
        console.log('Using cached data');
        return from(this.storageService.getActors()).pipe(
          // Use mock actors if no actors are found in local storage
          map(actors => actors.length ? actors : this.mockActors)
        );
      })
    );
  }

  // Get a specific actor by ID, first trying Firebase and falling back to local storage
  getActorById(id: string): Observable<Actor | undefined> {
    return from(this.firebaseService.getActorById(id)).pipe(
      // Convert null to undefined
      map(actor => actor ?? undefined),
      catchError(() => {
        console.log('Using cached data for actor');
        return from(this.storageService.getActors()).pipe(
          // Find actor by ID in local storage or mock actors
          map(actors => actors.find(actor => actor.id === id) || 
                       this.mockActors.find(actor => actor.id === id))
        );
      })
    );
  }

  // Search for actors by name, first trying Firebase and falling back to local storage
  searchActors(query: string): Observable<Actor[]> {
    return from(this.firebaseService.searchActors(query)).pipe(
      catchError(() => {
        console.log('Using cached data for search');
        return from(this.storageService.getActors()).pipe(
          map(actors => {
            // Use mock actors if no actors are found in local storage
            const actorsToSearch = actors.length ? actors : this.mockActors;
            // Filter actors by name
            return actorsToSearch.filter(actor => 
              actor.name.toLowerCase().includes(query.toLowerCase())
            );
          })
        );
      })
    );
  }
}


