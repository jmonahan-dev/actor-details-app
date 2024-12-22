// pages/actor-search/actor-search.page.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonSearchbar, 
         IonList, IonItem, IonAvatar, IonLabel, IonButton, 
         IonSpinner, IonButtons, IonBackButton } from '@ionic/angular/standalone';
import { TmdbService } from '../../services/tmdb.service';
import { ErrorHandlerService } from '../../services/error-handler.service';

@Component({
  selector: 'app-actor-search',
  templateUrl: './actor-search.page.html',
  styleUrls: ['./actor-search.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonSearchbar,
    IonList,
    IonItem,
    IonAvatar,
    IonLabel,
    IonSpinner,
    IonButtons,
    IonBackButton
  ]
})
export class ActorSearchPage {
   //Properties to manage search results and UI state
  searchResults: any[] = [];
  isLoading = false;

  constructor(
    private tmdbService: TmdbService, // Service to interact with TMDB API
    private errorHandler: ErrorHandlerService // Service to handle errors
  ) {}

   // Method to handle the search input
   async handleSearch(event: any) {
    const query = event.target.value; // Get the search query from the input field
    if (query.length < 2) return; // Exit if the query is too short (less than 2 characters)

    this.isLoading = true;
    try {
       //Call the TMDB service to search for actors and store the results
      this.searchResults = await this.tmdbService.searchActors(query);
    } catch (error) {
      this.errorHandler.handleError(error, 'Failed to search actors');
    } finally {
      this.isLoading = false;
    }
  }
}