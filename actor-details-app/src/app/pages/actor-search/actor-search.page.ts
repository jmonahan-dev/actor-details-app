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
  searchResults: any[] = [];
  isLoading = false;

  constructor(
    private tmdbService: TmdbService,
    private errorHandler: ErrorHandlerService
  ) {}

  async handleSearch(event: any) {
    const query = event.target.value;
    if (query.length < 2) return;

    this.isLoading = true;
    try {
      this.searchResults = await this.tmdbService.searchActors(query);
    } catch (error) {
      this.errorHandler.handleError(error, 'Failed to search actors');
    } finally {
      this.isLoading = false;
    }
  }
}