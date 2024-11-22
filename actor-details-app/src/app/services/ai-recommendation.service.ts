import { Injectable } from '@angular/core';
import { Actor } from '../models/actor.interface';
import { ActorService } from './actor.service';

@Injectable({
  providedIn: 'root'
})
export class AiRecommendationService {

  constructor(private actorService: ActorService) {}

  getSimilarActors(actor: Actor): Observable<Actor[]> {
    
    
  }
}
