import { Component } from '@angular/core';
import { IonApp, IonRouterOutlet, IonHeader, IonToolbar, IonButtons, IonButton, IonIcon } from '@ionic/angular/standalone';
import { moon, sunny } from 'ionicons/icons';
import { addIcons } from 'ionicons';
import { ThemeService } from './services/theme.service';


@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  standalone: true,
  imports: [IonApp, 
    IonRouterOutlet,
    IonHeader,
    IonToolbar,
    IonButtons,
    IonButton,
    IonIcon],
})
export class AppComponent {
  isDarkMode = false;


   constructor(private themeService: ThemeService) {
    addIcons({ moon, sunny });
    this.themeService.isDarkMode.subscribe(
      isDark => this.isDarkMode = isDark
    );
  }

  toggleTheme() {
    this.themeService.toggleTheme();
  }
}
