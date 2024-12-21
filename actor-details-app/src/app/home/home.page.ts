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

  // Component properties
  actors: Actor[] = []; // Array of actors fetched from the service
  filteredActors: Actor[] = []; // Array of actors filtered based on user inputs
  isLoading: boolean = false; // Loading state for the UI

  // Filter options
  selectedGenre: string = ''; // Selected genre filter
  selectedAwardType: string = ''; // Selected award type filter
  sortBy: string = 'name'; // Sorting option

  // Unique lists for filters
  genres: string[] = []; // List of unique genres
  awardTypes: string[] = []; // List of unique award types

  isDarkMode = true; // Boolean to track the theme (dark or light)

  constructor(
    private actorService: ActorService, // Service to fetch actors
    private firebaseService: FirebaseService, // Firebase service for database operations
    private themeService: ThemeService // Service for theme toggling
  ) {
    addIcons({
      'chevron-down-circle-outline': chevronDownCircleOutline,
      'star-outline': starOutline,
      'star': star,
      'sunny': sunny,
      'moon': moon
    });
  }

  //Lifecycle hook that runs when the component initializes
  async ngOnInit() {
    await this.initializeDatabase();//Initialize the Firebase database
    this.loadActors();//Load the list of actors
  }

  //Initialize Firebase database with initial actor data
  private async initializeDatabase() {
    try {
      await this.firebaseService.addInitialActors();
      console.log('Database initialized');
    } catch (e) {
      console.error('Error initializing database:', e);
    }
  }

   // Fetch the list of actors and initialize filter options
  private loadActors() {
    this.isLoading = true;
    this.actorService.getActors().subscribe(actors => {
      this.actors = actors;
      this.filteredActors = actors; //Initialize filtered actors
      this.updateFilterOptions();//Update filter options based on the fetched actors
      this.isLoading = false;
      //console.log('Loaded actors:', actors);
    });
  }

   //Update filter options based on the available actors
  private updateFilterOptions() {
    //Get unique genres using reduce instead of flatMap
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
   //Handle search input changes and apply filters
  handleSearch(event: any) {
    const query = event.target.value.toLowerCase();
    this.applyFilters(query);
  }
  
  //Apply filters based on search query, genre, and award type
  applyFilters(searchQuery: string = '') {
    this.isLoading = true;
    let filtered = [...this.actors];

    //Apply search query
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

   //Clear all filters and reset the filtered list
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
