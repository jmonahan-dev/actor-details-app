import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonButton, IonSpinner, IonIcon } from '@ionic/angular/standalone';
import { GeminiService } from '../../services/gemini.service';
import { ErrorHandlerService } from '../../services/error-handler.service';

//Define the component metadata
@Component({
  selector: 'app-actor-ai-insights',
  templateUrl: './actor-ai-insights.component.html',
  styleUrls: ['./actor-ai-insights.component.scss'],
  standalone: true,
  imports: [
    //Import necessary Angular and Ionic modules for this component
    CommonModule,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonButton,
    IonSpinner,
    IonIcon
  ]
})
export class ActorAiInsightsComponent {
  //Input property to receive the actor's name from a parent component
  @Input() actorName!: string;
  //Variable to hold AI insights data
  aiInsights: string = '';
  //Boolean flag to indicate whether AI insights are loading
  isLoadingInsights = false;

  //Inject necessary services for API calls and error handling
  constructor(
    private geminiService: GeminiService,
    private errorHandler: ErrorHandlerService
  ) {}

   //Method to load AI insights for a specific actor
  async loadAiInsights() {
     //If no actor name is provided, exit the method
    if (!this.actorName) return;

    //Set loading state to true
    this.isLoadingInsights = true;
    try {
      //Fetch AI insights using the GeminiService
      this.aiInsights = await this.geminiService.getActorInsights(this.actorName);
      //Show a success message using the ErrorHandlerService
      await this.errorHandler.showSuccess('AI insights generated successfully');
    } catch (error) {
      this.errorHandler.handleError(error, 'Failed to generate AI insights');
    } finally {
      //Reset the loading state to false
      this.isLoadingInsights = false;
    }
  }
}