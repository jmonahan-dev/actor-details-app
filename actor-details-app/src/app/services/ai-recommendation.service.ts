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
    .filter(actor => actor.id !== targetActor.id)
      .map(actor => ({
        ...actor,
        score: this.calculateSimilarityScore(actor, targetActor)
      }))
      .sort((a: any, b: any) => b.score - a.score)
      .slice(0, 3);
  }

  private calculateSimilarityScore(actor1: Actor, actor2: Actor): number  {
    let score = 0;

    // Compare movies by year and role type
    const commonYears = actor1.movies.filter(m1 => 
      actor2.movies.some(m2 => Math.abs(m1.year - m2.year) <= 5)
    ).length;

    // Compare awards
    const commonAwards = actor1.awards.filter(a1 =>
      actor2.awards.some(a2 => a1.category === a2.category)
    ).length;

    score = (commonYears * 2) + (commonAwards * 3);
    return score;
  }
}
