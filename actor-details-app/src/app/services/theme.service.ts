import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Preferences } from '@capacitor/preferences';



@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private darkMode = new BehaviorSubject<boolean>(false);
  isDarkMode = this.darkMode.asObservable();

  constructor() {
    this.loadTheme();
  }

  async toggleTheme() {
    const isDark = !this.darkMode.value;
    this.darkMode.next(isDark);
    document.body.classList.toggle('dark', isDark);
    await Preferences.set({
      key: 'darkMode',
      value: JSON.stringify(isDark)
    });
  }

  private async loadTheme() {
    const { value } = await Preferences.get({ key: 'darkMode' });
    const isDark = value ? JSON.parse(value) : false;
    this.darkMode.next(isDark);
    document.body.classList.toggle('dark', isDark);
  }

}
