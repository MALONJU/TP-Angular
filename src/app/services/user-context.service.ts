import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { UserProfile } from './user.service';

export interface UserContextData extends UserProfile {}

@Injectable({ providedIn: 'root' })
export class UserContextService {
  private readonly storageKey = 'user_context';
  private userSubject = new BehaviorSubject<UserContextData | null>(this.loadFromStorage());
  user$: Observable<UserContextData | null> = this.userSubject.asObservable();

  setUser(user: UserContextData | null): void {
    if (user) {
      localStorage.setItem(this.storageKey, JSON.stringify(user));
    } else {
      localStorage.removeItem(this.storageKey);
    }
    this.userSubject.next(user);
  }

  getUser(): UserContextData | null {
    return this.userSubject.getValue();
  }

  clearUser(): void {
    this.setUser(null);
  }

  private loadFromStorage(): UserContextData | null {
    try {
      const raw = localStorage.getItem(this.storageKey);
      return raw ? (JSON.parse(raw) as UserContextData) : null;
    } catch {
      return null;
    }
  }
}


