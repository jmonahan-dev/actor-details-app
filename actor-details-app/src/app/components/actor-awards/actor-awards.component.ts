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
    CommonModule,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonList,
    IonItem,
    IonLabel
  ]
})
export class ActorAwardsComponent {
  @Input() awards: Award[] = [];
}