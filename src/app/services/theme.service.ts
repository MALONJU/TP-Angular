import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export type ThemeMode = 'light' | 'dark';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly storageKey = 'theme_mode';
  private themeSubject = new BehaviorSubject<ThemeMode>(this.loadTheme());
  theme$ = this.themeSubject.asObservable();

  setTheme(mode: ThemeMode): void {
    this.themeSubject.next(mode);
    localStorage.setItem(this.storageKey, mode);
    this.applyTheme(mode);
  }

  toggleTheme(): void {
    const next: ThemeMode = this.themeSubject.getValue() === 'dark' ? 'light' : 'dark';
    this.setTheme(next);
  }

  getTheme(): ThemeMode {
    return this.themeSubject.getValue();
  }

  applyTheme(mode: ThemeMode = this.getTheme()): void {
    const root = document.documentElement;
    root.setAttribute('data-theme', mode);
  }

  private loadTheme(): ThemeMode {
    const stored = localStorage.getItem(this.storageKey) as ThemeMode | null;
    return stored === 'dark' || stored === 'light' ? stored : 'light';
  }
}


