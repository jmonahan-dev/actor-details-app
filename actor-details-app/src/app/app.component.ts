// Main app component that controls the application shell and theme toggling
import { Component } from '@angular/core';
import { IonApp, IonRouterOutlet, IonHeader, IonToolbar, IonButtons, IonButton, IonIcon, IonTitle } from '@ionic/angular/standalone';
import { moon, sunny } from 'ionicons/icons';
import { addIcons } from 'ionicons';
import { ThemeService } from './services/theme.service';
import { IonBackButton } from '@ionic/angular/standalone';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';


@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  standalone: true,
  // Import required Ionic components for the app shell
  imports: [IonApp, 
    IonRouterOutlet,
    IonHeader,
    IonToolbar,
    IonButtons,
    IonButton,
    IonIcon,
    IonBackButton,
    IonTitle
  ],
})
export class AppComponent {
  // Track the current theme state
  isDarkMode = false;
  // Control visibility of the back button
  showBackButton = false;
  pageTitle: string = 'Actor Details';

  constructor(
    private themeService: ThemeService,
    private router: Router
  ) {
    // Register the theme icons
    addIcons({ moon, sunny });
    
    // Subscribe to theme changes
    this.themeService.isDarkMode.subscribe(
      isDark => this.isDarkMode = isDark
    );
    
    // Listen to route changes to show/hide back button
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: any) => {
      // Hide back button on home page, show it everywhere else
      this.showBackButton = !event.url.includes('/home');
    });
  }

  // Method to toggle between light and dark themes
  toggleTheme() {
    this.themeService.toggleTheme();
  }
}
