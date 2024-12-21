import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonButton, IonIcon } from '@ionic/angular/standalone';
import { CameraService } from '../../services/camera.service';
import { ErrorHandlerService } from '../../services/error-handler.service';

@Component({
  selector: 'app-actor-photo-comparison',
  templateUrl: './actor-photo-comparison.component.html',
  styleUrls: ['./actor-photo-comparison.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonButton,
    IonIcon
  ]
})
export class ActorPhotoComparisonComponent {
  @Input() actorName!: string;
  @Input() actorImage!: string;
  selfieImage?: string;

  constructor(
    private cameraService: CameraService,
    private errorHandler: ErrorHandlerService
  ) {}

  async takePicture() {
    try {
       //Use the CameraService to capture an image
      const image = await this.cameraService.takePicture();
      this.selfieImage = image;
       //Notify the user of success
      this.errorHandler.showSuccess('Photo taken successfully!');
    } catch (error) {
      this.errorHandler.handleError(error, 'Failed to take photo');
    }
  }
}