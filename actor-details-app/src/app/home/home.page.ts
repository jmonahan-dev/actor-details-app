import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonLabel, IonAvatar, IonSearchbar,
   IonSelect, IonSelectOption, IonSpinner, 
         IonChip, IonIcon, IonButton, IonButtons,  // Added IonButtons
  } from '@ionic/angular/standalone';
import { ActorService } from '../services/actor.service';
import { Actor } from '../models/actor.interface';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FirebaseService } from '../services/firebase.service';
import { IonRefresher, IonRefresherContent } from '@ionic/angular/standalone';
import { chevronDownCircleOutline, starOutline, star, sunny, moon } from 'ionicons/icons';
import { addIcons } from 'ionicons';
import { ThemeService } from '../services/theme.service'; // Add this


@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    FormsModule,
    RouterModule, CommonModule, IonHeader, IonToolbar, IonTitle, IonContent,
     IonList, IonItem, IonLabel, IonAvatar, IonSearchbar,  IonSelect,
     IonSelectOption,
     IonSpinner,
     IonChip,
     IonIcon,
     IonButton,
     IonButtons,  // Added IonButtons
     IonRefresher,
     IonRefresherContent
  ]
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

  isDarkMode = true;

  constructor(private actorService: ActorService,
    private firebaseService: FirebaseService,
    private themeService: ThemeService
  ) {
    addIcons({
      'chevron-down-circle-outline': chevronDownCircleOutline,
      'star-outline': starOutline,
      'star': star,
      'sunny': sunny,
      'moon': moon
    });
  }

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
      //console.log('Loaded actors:', actors);
    });
  }

  private updateFilterOptions() {
    // Get unique genres using reduce instead of flatMap
    const genreSet = new Set<string>();
    this.actors.forEach(actor => {
      actor.genres.forEach(genre => genreSet.add(genre));
    });
    this.genres = Array.from(genreSet);
    
    // Get unique award types
    const awardTypeSet = new Set<string>();
    this.actors.forEach(actor => {
      actor.awards.forEach(award => awardTypeSet.add(award.category));
    });
    this.awardTypes = Array.from(awardTypeSet);
  }

  handleSearch(event: any) {
    const query = event.target.value.toLowerCase();
    this.applyFilters(query);
  }
  
  applyFilters(searchQuery: string = '') {
    this.isLoading = true;
    let filtered = [...this.actors];

    // Apply search query
    if (searchQuery) {
      filtered = filtered.filter(actor => 
        actor.name.toLowerCase().includes(searchQuery) ||
        actor.movies.some(movie => movie.title.toLowerCase().includes(searchQuery))
      );
    }

    // Apply genre filter
    if (this.selectedGenre) {
      filtered = filtered.filter(actor => 
        actor.genres.includes(this.selectedGenre)
      );
    }

    // Apply award filter
    if (this.selectedAwardType) {
      filtered = filtered.filter(actor => 
        actor.awards.some(award => award.category === this.selectedAwardType)
      );
    }

     // Apply sorting
     filtered.sort((a, b) => {
      switch (this.sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'age':
          return new Date(b.birthDate).getTime() - new Date(a.birthDate).getTime();
        case 'movies':
          return b.movies.length - a.movies.length;
        default:
          return 0;
      }
    });

    this.filteredActors = filtered;
    this.isLoading = false;
  }

  clearFilters() {
    this.selectedGenre = '';
    this.selectedAwardType = '';
    this.sortBy = 'name';
    this.applyFilters();
  
  }

  handleRefresh(event: any) {
    setTimeout(() => {
      // Reload actors
      this.loadActors();
      // Complete the refresher
      event.target.complete();
    }, 1500);
  }

  toggleTheme() {
    this.isDarkMode = !this.isDarkMode;
    document.body.classList.toggle('dark', this.isDarkMode);
    
    console.log('Theme toggled:', this.isDarkMode);
  }

}
