import { Component, OnInit, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { 
  IonCard, 
  IonCardHeader, 
  IonCardTitle, 
  IonCardSubtitle, 
  IonCardContent,
  IonSkeletonText,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton,
  IonIcon,
  IonItem,
  IonLabel,
  IonList,
  IonButtons,     // Added
  IonBackButton   // Added
} from '@ionic/angular/standalone';
import { Actor } from '../../models/actor.interface';

@Component({
  selector: 'app-actor-info',
  templateUrl: './actor-info.component.html',
  styleUrls: ['./actor-info.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent,
    IonSkeletonText,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButton,
    IonIcon,
    IonItem,
    IonLabel,
    IonList,
    IonButtons,     // Added
    IonBackButton   // Added
  ]
})
export class ActorInfoComponent  implements OnInit {
  @Input() actor?: Actor;
  @Input() isLoading: boolean = false;
  @Input() error?: string;

  constructor() { }

  ngOnInit() {}

}
