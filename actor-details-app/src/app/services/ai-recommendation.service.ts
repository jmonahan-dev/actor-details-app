import { Injectable } from '@angular/core';
import { Actor } from '../models/actor.interface';
import { ActorService } from './actor.service';
import { Observable, map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AiRecommendationService {

  constructor(private actorService: ActorService) {}

  getSimilarActors(actor: Actor): Observable<Actor[]> {
    return this.actorService.getActors().pipe(
      map(actors => this.rankSimilarActors(actors, actor))
    );
    
  }

  private rankSimilarActors(actors: Actor[], targetActor: Actor): Actor[] {
    return actors

  }
}
