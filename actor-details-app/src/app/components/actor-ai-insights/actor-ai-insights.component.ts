import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonButton, IonSpinner, IonIcon } from '@ionic/angular/standalone';
import { GeminiService } from '../../services/gemini.service';
import { ErrorHandlerService } from '../../services/error-handler.service';

@Component({
  selector: 'app-actor-ai-insights',
  templateUrl: './actor-ai-insights.component.html',
  styleUrls: ['./actor-ai-insights.component.scss'],
  standalone: true,
  imports: [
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
  @Input() actorName!: string;
  aiInsights: string = '';
  isLoadingInsights = false;

  constructor(
    private geminiService: GeminiService,
    private errorHandler: ErrorHandlerService
  ) {}

  async loadAiInsights() {
    if (!this.actorName) return;

    this.isLoadingInsights = true;
    try {
      this.aiInsights = await this.geminiService.getActorInsights(this.actorName);
      await this.errorHandler.showSuccess('AI insights generated successfully');
    } catch (error) {
      this.errorHandler.handleError(error, 'Failed to generate AI insights');
    } finally {
      this.isLoadingInsights = false;
    }
  }
}