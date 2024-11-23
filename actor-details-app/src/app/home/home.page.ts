import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonLabel, IonAvatar, IonSearchbar  } from '@ionic/angular/standalone';
import { ActorService } from '../services/actor.service';
import { Actor } from '../models/actor.interface';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FirebaseService } from '../services/firebase.service';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [RouterModule, CommonModule, IonHeader, IonToolbar, IonTitle, IonContent,
     IonList, IonItem, IonLabel, IonAvatar, IonSearchbar],
})
export class HomePage {

  actors: Actor[] = [];
  filteredActors: Actor[] = [];
  isLoading: boolean = false;

  // Filter options
  selectedGenre: string = '';
  selectedAwardType: string = '';
  sortBy: string = 'name';
  
  // Unique lists for filters
  genres: string[] = [];
  awardTypes: string[] = [];

  constructor(private actorService: ActorService,
    private firebaseService: FirebaseService
  ) {}

  async ngOnInit() {
    await this.initializeDatabase();
    this.loadActors();
  }

  private async initializeDatabase() {
    try {
      await this.firebaseService.addInitialActors();
      console.log('Database initialized');
    } catch (e) {
      console.error('Error initializing database:', e);
    }
  }

  private loadActors() {
    this.isLoading = true;
    this.actorService.getActors().subscribe(actors => {
      this.actors = actors;
      this.filteredActors = actors; // Initialize filtered actors
      this.updateFilterOptions();
      this.isLoading = false;
      console.log('Loaded actors:', actors);
    });
  }

  private updateFilterOptions() {
    // Get unique genres
    this.genres = [...new Set(this.actors.flatMap(actor => actor.genres))];
    
    // Get unique award types
    this.awardTypes = [...new Set(this.actors.flatMap(actor => 
      actor.awards.map(award => award.category)
    ))];
  }


  handleSearch(event: any) {
    const query = event.target.value.toLowerCase();
    if (!query) {
      // If search is empty, show all actors
      this.filteredActors = this.actors;
    } else {
      // Filter actors based on search
      this.filteredActors = this.actors.filter(actor =>
        actor.name.toLowerCase().includes(query)
      );
    }
  }
}
