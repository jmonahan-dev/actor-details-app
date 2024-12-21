// This service manages the app's theme (dark/light mode) and persists the user's preference
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Preferences } from '@capacitor/preferences';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  // Keep track of dark mode state and make it observable so components can react to changes
  private darkMode = new BehaviorSubject<boolean>(false);
  isDarkMode = this.darkMode.asObservable();

  constructor() {
    // Load saved theme preference when service starts
    this.loadTheme();
  }

  // Switch between light and dark themes
  async toggleTheme() {
    const isDark = !this.darkMode.value;
    this.darkMode.next(isDark);
    // Apply theme to the body element
    document.body.classList.toggle('dark', isDark);
    // Save user's preference
    await Preferences.set({
      key: 'darkMode',
      value: JSON.stringify(isDark)
    });
  }

  // Load saved theme preference from storage
  private async loadTheme() {
    const { value } = await Preferences.get({ key: 'darkMode' });
    const isDark = value ? JSON.parse(value) : false;
    this.darkMode.next(isDark);
    document.body.classList.toggle('dark', isDark);
  }
}
