// tmdb-actor-details.page.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonBackButton, 
         IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, 
         IonList, IonItem, IonLabel, IonSpinner } from '@ionic/angular/standalone';
import { ActivatedRoute } from '@angular/router';
import { TmdbService } from '../../services/tmdb.service';
import { ErrorHandlerService } from '../../services/error-handler.service';

@Component({
  selector: 'app-tmdb-actor-details',
  templateUrl: './tmdb-actor-details.page.html',
  styleUrls: ['./tmdb-actor-details.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButtons,
    IonBackButton,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent,
    IonList,
    IonItem,
    IonLabel,
    IonSpinner
  ]
})
export class TmdbActorDetailsPage implements OnInit {
  actorDetails: any;
  isLoading = true;
  error?: string;

  constructor(
    private route: ActivatedRoute,
    private tmdbService: TmdbService,
    private errorHandler: ErrorHandlerService
  ) {}

  ngOnInit() {
    this.loadActorDetails();
  }

  //Method to load actor details based on the route parameter
  private async loadActorDetails() {
    const id = this.route.snapshot.paramMap.get('id');//Retrieve the actor ID from the route
    if (!id) {
      //Handle the case where no ID is found in the route
      this.error = 'Actor ID not found';
      return;
    }

    try {
      //Call the TMDB service to fetch actor details
      this.actorDetails = await this.tmdbService.getActorDetails(id);
    } catch (error) {
      //Handle errors that occur during the fetch process
      this.errorHandler.handleError(error, 'Failed to load actor details');
      this.error = 'Failed to load actor details';
    } finally {
      //Reset the loading state regardless of success or failure
      this.isLoading = false;
    }
  }
}