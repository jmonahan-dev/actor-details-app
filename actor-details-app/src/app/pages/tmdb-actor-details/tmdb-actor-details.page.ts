import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';

@Component({
  selector: 'app-tmdb-actor-details',
  templateUrl: './tmdb-actor-details.page.html',
  styleUrls: ['./tmdb-actor-details.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class TmdbActorDetailsPage implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
