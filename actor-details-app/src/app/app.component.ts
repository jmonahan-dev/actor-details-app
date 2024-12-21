import { Component } from '@angular/core';
import { IonApp, IonRouterOutlet, IonHeader, IonToolbar, IonButtons, IonButton, IonIcon } from '@ionic/angular/standalone';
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
  imports: [IonApp, 
    IonRouterOutlet,
    IonHeader,
    IonToolbar,
    IonButtons,
    IonButton,
    IonIcon,
    IonBackButton
  ],
})
export class AppComponent {
  isDarkMode = false;
  showBackButton = false;

  constructor(
    private themeService: ThemeService,
    private router: Router
  ) {
    addIcons({ moon, sunny });
    this.themeService.isDarkMode.subscribe(
      isDark => this.isDarkMode = isDark
    );
    
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: any) => {
      // Hide back button on home page, show it elsewhere
      this.showBackButton = !event.url.includes('/home');
    });
  }

  toggleTheme() {
    this.themeService.toggleTheme();
  }
}
