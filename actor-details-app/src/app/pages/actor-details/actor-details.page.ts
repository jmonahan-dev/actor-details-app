// Component that displays detailed information about a specific actor
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonBackButton, IonButton, IonIcon } from '@ionic/angular/standalone';
import { ActorService } from '../../services/actor.service';
import { Actor } from '../../models/actor.interface';
import { ActivatedRoute } from '@angular/router';
import { ErrorHandlerService } from '../../services/error-handler.service';
import { RatingsService, Rating } from '../../services/ratings.service';
import { catchError, finalize } from 'rxjs/operators';
import { Timestamp } from 'firebase/firestore';
import { addIcons } from 'ionicons';
import { shareOutline, starOutline, star, camera, cameraOutline } from 'ionicons/icons';
import { Share } from '@capacitor/share';
import { IonFab, IonFabButton } from '@ionic/angular/standalone';

// Import Components
import { ActorInfoComponent } from '../../components/actor-info/actor-info.component';
import { ActorAiInsightsComponent } from '../../components/actor-ai-insights/actor-ai-insights.component';
import { ActorMoviesComponent } from '../../components/actor-movies/actor-movies.component';
import { ActorAwardsComponent } from '../../components/actor-awards/actor-awards.component';
import { ActorSocialComponent } from '../../components/actor-social/actor-social.component';
import { ActorReviewsComponent } from '../../components/actor-reviews/actor-reviews.component';
import { ActorPhotoComparisonComponent } from 'src/app/components/actor-photo-comparison/actor-photo-comparison.component';
@Component({
  selector: 'app-actor-details',
  templateUrl: './actor-details.page.html',
  styleUrls: ['./actor-details.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonButtons,
    IonBackButton,
    IonButton,
    IonIcon,
    ActorInfoComponent,
    ActorAiInsightsComponent,
    ActorMoviesComponent,
    ActorAwardsComponent,
    ActorSocialComponent,
    ActorReviewsComponent,
    ActorPhotoComparisonComponent,
    IonFab,
    IonFabButton
  ]
})
export class ActorDetailsPage implements OnInit {
  // Properties to hold actor data and UI state
  actor?: Actor;
  isLoading = true;
  error?: string;
  ratings: Rating[] = [];
  averageRating: number = 0;
  
  // Template for new ratings
  newRating: Rating = {
    actorId: '',
    rating: 3,//Default rating value
    comment: '',
    userName: '',
    date: new Date()
  };

  constructor(
    private route: ActivatedRoute, // To access route parameters
    private actorService: ActorService, // Service to fetch actor data
    private errorHandler: ErrorHandlerService, // Service to handle errors
    private ratingsService: RatingsService // Service to fetch and submit ratings
  ) {
    // Register icons needed for this page
    addIcons({ shareOutline, starOutline, star, camera, cameraOutline });
  }

  ngOnInit() {
    // Load initial data when component starts
    this.loadActor();
    this.loadRatings();
  }

  // Fetch actor details from service
  private loadActor() {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) {
      this.error = 'Actor ID not found';
      return;
    }

    this.isLoading = true;
    this.actorService.getActorById(id).pipe(
      //Handle errors during the fetch process
      catchError(error => {
        this.error = 'Failed to load actor details';
        this.errorHandler.handleError(error);
        throw error;
      }),
      //Reset loading state when the request is complete
      finalize(() => this.isLoading = false)
    ).subscribe(actor => {
      if (actor) {
        this.actor = actor;
      } else {
        this.error = 'Actor not found';
      }
    });
  }

  // Load actor ratings from service
  private async loadRatings() {
    if (!this.actor?.id) return;
    
    try {
      const rawRatings = await this.ratingsService.getRatingsForActor(this.actor.id);
      //Convert raw ratings to appropriate format
      this.ratings = rawRatings.map(rating => ({
        ...rating,
        date: this.convertToDate(rating.date)
      }));
      //Calculate the average rating
      this.averageRating = await this.ratingsService.getAverageRating(this.actor.id);
    } catch (error) {
      console.error('Error loading ratings:', error);
    }
  }
 //Convert Firebase Timestamp or Date to a JavaScript Date object
  private convertToDate(date: Date | Timestamp): Date {
    if (date instanceof Date) return date;
    return (date as any).toDate?.() || date;
  }

  // Handle rating form submission
  async submitRating(form: NgForm): Promise<void> {
    if (!form.valid || !this.actor?.id) return;//Validate the form and actor ID

    try {
      //Submit the new rating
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

  // Share actor details using device's native share functionality
  async shareActor() {
    if (!this.actor) return;//Ensure actor details are available

    try {
      await Share.share({
        title: this.actor.name,
        text: `Check out ${this.actor.name}: ${this.actor.biography?.slice(0, 100)}...`,
        dialogTitle: 'Share Actor Profile',
        url: window.location.href
      });
    } catch (error) {
      this.errorHandler.handleError(error, 'Failed to share');
    }
  }
}