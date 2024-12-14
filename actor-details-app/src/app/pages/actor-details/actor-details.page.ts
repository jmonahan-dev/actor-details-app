import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonList, IonItem, IonLabel, IonBackButton, IonButtons, IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonCardSubtitle, IonAvatar, IonButton, IonSpinner, IonSkeletonText, IonIcon, IonListHeader, IonRange, IonTextarea, IonInput } from '@ionic/angular/standalone';
import { ActorService } from '../../services/actor.service';
import { Actor } from '../../models/actor.interface';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AiRecommendationService } from '../../services/ai-recommendation.service';
import { GeminiService } from '../../services/gemini.service';
import { ErrorHandlerService } from '../../services/error-handler.service';
import { catchError, finalize } from 'rxjs/operators';
import { CameraService } from '../../services/camera.service';
import { RatingsService, Rating } from '../../services/ratings.service';
import { Timestamp } from 'firebase/firestore';
import { addIcons } from 'ionicons';
import { shareOutline, starOutline, star, cameraOutline, camera, logoTwitter, logoInstagram, logoFacebook } from 'ionicons/icons';


@Component({
  selector: 'app-actor-details',
  templateUrl: './actor-details.page.html',
  styleUrls: ['./actor-details.page.scss'],
  standalone: true,
  imports: [CommonModule,
    FormsModule,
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
    IonButton,
    IonSpinner,
    IonSkeletonText,
    IonIcon,
    IonListHeader,
    RouterLink,
    IonRange,
    IonTextarea,
    IonInput
  ]
})
export class ActorDetailsPage implements OnInit {
  actor?: Actor;
  similarActors: Actor[] = [];
  aiInsights: string = '';
  isLoading = true;
  isLoadingInsights = false;
  error?: string;
  selfieImage?: string;
  newRating: Rating = {
    actorId: '',
    rating: 3,
    comment: '',
    userName: '',
    date: new Date()
  };
  ratings: Rating[] = [];
  averageRating: number = 0;


  constructor(
    private route: ActivatedRoute,
    private actorService: ActorService,
    private aiRecommendationService: AiRecommendationService,
    private geminiService: GeminiService,
    private errorHandler: ErrorHandlerService,
    private cameraService: CameraService,
    private ratingsService: RatingsService
  ) {
    addIcons({ 
      shareOutline, 
      starOutline, 
      star, 
      cameraOutline, 
      camera, 
      logoTwitter, 
      logoInstagram, 
      logoFacebook 
    });
  }


  ngOnInit() {
    this.loadActor();
    this.loadRatings();
  }

  private loadActor() {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) {
      this.error = 'Actor ID not found';
      return;
    }

    this.isLoading = true;
    this.actorService.getActorById(id).pipe(
      catchError(error => {
        this.error = 'Failed to load actor details';
        this.errorHandler.handleError(error);
        throw error;
      }),
      finalize(() => this.isLoading = false)
    ).subscribe(actor => {
      if (actor) {
        this.actor = actor;
      } else {
        this.error = 'Actor not found';
      }
    });
  }

  async loadAiInsights() {
    if (!this.actor) return;

    this.isLoadingInsights = true;
    try {
      this.aiInsights = await this.geminiService.getActorInsights(this.actor.name);
      await this.errorHandler.showSuccess('AI insights generated successfully');
    } catch (error) {
      this.errorHandler.handleError(error, 'Failed to generate AI insights');
    } finally {
      this.isLoadingInsights = false;
    }
  }

  async shareActor() {
    if (!this.actor) return;
  
    try {
      await navigator.share({
        title: this.actor.name,
        text: this.actor.biography,
        url: window.location.href
      });
    } catch (error) {
      this.errorHandler.handleError(error, 'Failed to share actor');
    }
  }

  retry() {
    this.error = undefined;
    this.loadActor();
  }

  async takePicture() {
    try {
      const image = await this.cameraService.takePicture();
      this.selfieImage = image;
      this.errorHandler.showSuccess('Photo taken successfully!');
    } catch (error) {
      this.errorHandler.handleError(error, 'Failed to take photo');
    }
  }

  private async loadRatings() {
    if (!this.actor?.id) return;
    
    try {
      const rawRatings = await this.ratingsService.getRatingsForActor(this.actor.id);
      this.ratings = rawRatings.map(rating => ({
        ...rating,
        date: this.convertToDate(rating.date)
      }));
      this.averageRating = await this.ratingsService.getAverageRating(this.actor.id);
    } catch (error) {
      console.error('Error loading ratings:', error);
    }
  }

  private convertToDate(date: Date | Timestamp): Date {
    if (date instanceof Date) return date;
    return (date as any).toDate?.() || date;
  }

  async submitRating(form: NgForm): Promise<void> {
    if (!form.valid || !this.actor?.id) return;

    try {
      await this.ratingsService.addRating({
        ...this.newRating,
        actorId: this.actor.id,
        date: new Date()
      });

      form.resetForm();
      this.newRating = {
        actorId: '',
        rating: 3,
        comment: '',
        userName: '',
        date: new Date()
      };
      await this.loadRatings();
      this.errorHandler.showSuccess('Rating submitted successfully');
    } catch (error) {
      this.errorHandler.handleError(error, 'Error submitting rating');
    }
  }

}