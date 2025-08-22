// Update app.ts to import the Content component and RouterModule
import { Component, OnInit } from '@angular/core';
import { Header } from './components/header/header';
import { ContentComponent } from './components/content/content.component';
import { Footer } from './components/footer/footer';
import { ThemeService } from './services/theme.service';
import { UserService } from './services/user.service';
import { UserContextService } from './services/user-context.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Header, ContentComponent, Footer],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class AppComponent implements OnInit {
  title = 'Angular Course';

  constructor(private theme: ThemeService, private userService: UserService, private userContext: UserContextService) {}

  ngOnInit(): void {
    // Apply persisted theme on startup
    this.theme.applyTheme();

    // If token exists but no user context yet, load profile once
    if (!this.userContext.getUser()) {
      this.userService.getProfile().subscribe({
        next: (user) => this.userContext.setUser(user),
        error: () => this.userContext.clearUser()
      });
    }
  }
}