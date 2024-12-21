import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonList, IonItem, IonLabel } from '@ionic/angular/standalone';
import { Award } from '../../models/actor.interface';

@Component({
  selector: 'app-actor-awards',
  templateUrl: './actor-awards.component.html',
  styleUrls: ['./actor-awards.component.scss'],
  standalone: true,
  imports: [
    CommonModule,       // Provides common Angular directives like *ngIf, *ngFor
    IonCard,            // Ionic card component for layout
    IonCardHeader,      // Header section for the card
    IonCardTitle,       // Title component for the card header
    IonCardContent,     // Content container for the card
    IonList,            // Ionic list to display awards as a list
    IonItem,            // List item to represent each award
    IonLabel            // Text label for award details
  ]
})
export class ActorAwardsComponent {
  //Input property to receive the list of awards from a parent component
  @Input() awards: Award[] = []; //Array of `Award` objects with a default value of an empty array
}