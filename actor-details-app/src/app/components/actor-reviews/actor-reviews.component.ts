import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, 
         IonList, IonItem, IonLabel, IonButton, IonIcon, IonRange, IonTextarea, 
         IonInput, IonListHeader } from '@ionic/angular/standalone';
import { Rating } from '../../services/ratings.service';

@Component({
  selector: 'app-actor-reviews',
  templateUrl: './actor-reviews.component.html',
  styleUrls: ['./actor-reviews.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent,
    IonList,
    IonItem,
    IonLabel,
    IonButton,
    IonIcon,
    IonRange,
    IonTextarea,
    IonInput,
    IonListHeader
  ]
})
export class ActorReviewsComponent {
  @Input() ratings: Rating[] = [];
  @Input() averageRating: number = 0;
  @Input() newRating!: Rating;
  @Output() ratingSubmit = new EventEmitter<NgForm>();

  submitRating(form: NgForm) {
    this.ratingSubmit.emit(form);
  }
}