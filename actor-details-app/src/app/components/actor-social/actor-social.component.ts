// Component for displaying an actor's social media links and presence
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonList, IonItem, IonLabel, IonIcon } from '@ionic/angular/standalone';
import { SocialMedia } from '../../models/actor.interface';
import { addIcons } from 'ionicons';
import { shareOutline, starOutline, star, cameraOutline, camera, logoTwitter, logoInstagram, logoFacebook } from 'ionicons/icons';

@Component({
  selector: 'app-actor-social',
  templateUrl: './actor-social.component.html',
  styleUrls: ['./actor-social.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonList,
    IonItem,
    IonLabel,
    IonIcon,
  ]
})
export class ActorSocialComponent {
  // Input property to receive social media data from parent component
  @Input() socialMedia?: SocialMedia;

  constructor() {
    // Register social media icons for use in the template
    addIcons({ 
      shareOutline, 
      starOutline, 
      star, 
      cameraOutline, 
      camera, 
      logoTwitter, 
      logoInstagram, 
      logoFacebook
    });
  }
}