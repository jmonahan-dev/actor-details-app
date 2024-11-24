import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonList, IonItem, IonLabel, IonBackButton, IonButtons, IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonCardSubtitle, IonAvatar } from '@ionic/angular/standalone';
import { ActorService } from '../../services/actor.service';
import { Actor } from '../../models/actor.interface';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AiRecommendationService } from '../../services/ai-recommendation.service';
import { GeminiService } from '../../services/gemini.service';
import { ErrorHandlerService } from '../../services/error-handler.service';


@Component({
  selector: 'app-actor-details',
  templateUrl: './actor-details.page.html',
  styleUrls: ['./actor-details.page.scss'],
  standalone: true,
  imports: [CommonModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonList,
    IonItem,
    IonLabel,
    IonBackButton,
    IonButtons,
    IonCard,
    IonCardContent,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonAvatar,
    RouterLink
  ]
})
export class ActorDetailsPage implements OnInit {
  actor?: Actor;
  similarActors: Actor[] = [];
  aiInsights: string = '';
  isLoading = true;
  isLoadingInsights = false;
  error?: string;

  constructor(
    private route: ActivatedRoute,
    private actorService: ActorService,
    private aiRecommendationService: AiRecommendationService,
    private geminiService: GeminiService,
    private errorHandler: ErrorHandlerService
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.actorService.getActorById(id).subscribe(actor => {
        this.actor = actor;
        if (actor) {
          this.loadSimilarActors(actor);
          this.loadAiInsights(actor.name);
        }
      });
    }
  }

  private loadSimilarActors(actor: Actor) {
    this.aiRecommendationService.getSimilarActors(actor).subscribe(actors => {
      this.similarActors = actors;
    });
  }


  private async loadAiInsights(actorName: string) {
    try {
      this.aiInsights = await this.geminiService.getActorInsights(actorName);
    } catch (error) {
      console.error('Error loading AI insights:', error);
    }
  }

}