import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ThemeService, ThemeMode } from '../../services/theme.service';
import { UserContextService } from '../../services/user-context.service';
import { Observable } from 'rxjs';
import { UserProfile } from '../../services/user.service';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.scss']
})
export class SettingsComponent implements OnInit {
  currentTheme: ThemeMode = 'light';
  user$: Observable<UserProfile | null>;

  constructor(private theme: ThemeService, private userContext: UserContextService) {
    this.user$ = this.userContext.user$;
  }

  ngOnInit(): void {
    this.currentTheme = this.theme.getTheme();
  }

  setTheme(mode: ThemeMode): void {
    this.currentTheme = mode;
    this.theme.setTheme(mode);
  }
}