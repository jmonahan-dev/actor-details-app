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
  imports: [RouterModule, CommonModule, IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonLabel, IonAvatar, IonSearchbar],
})
export class HomePage {

  actors: Actor[] = [];

  constructor(private actorService: ActorService,
    private firebaseService: FirebaseService
  ) {}

  async ngOnInit() {
    await this.initializeDatabase();
    this.loadActors();
  }

  private loadActors() {
    this.actorService.getActors().subscribe(actors => {
      this.actors = actors;
      console.log('Loaded actors:', actors);
    });
  }

   handleSearch(event: any) {
    const query = event.target.value.toLowerCase();
    this.actorService.searchActors(query).subscribe(results => {
      this.actors = results;
    });
  }

  private async initializeDatabase() {
    try {
      await this.firebaseService.addInitialActors();
      console.log('Database initialized');
    } catch (e) {
      console.error('Error initializing database:', e);
    }
  }
}
