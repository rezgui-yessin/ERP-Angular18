import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of, throwError } from 'rxjs';
import { delay, tap } from 'rxjs/operators';
import { User } from '../models/models';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();
  private loggedIn = new BehaviorSubject<boolean>(false);
  public isLoggedIn$ = this.loggedIn.asObservable();

  constructor() {
    // Check local storage for token/user
    const storedUser = localStorage.getItem('erp_user');
    if (storedUser) {
      this.currentUserSubject.next(JSON.parse(storedUser));
      this.loggedIn.next(true);
    }
  }

  login(email: string, password: string): Observable<User> {
    // Mock login logic
    if (email === 'admin@erp.com' && password === 'admin') {
      const user: User = { 
        id: 1, 
        email, 
        username: 'admin', 
        name: 'Super Admin', 
        role: 'Admin',
        avatar: 'assets/avatar.png'
      };
      return of(user).pipe(
        delay(1000), // Simulate API delay
        tap(u => this.setSession(u))
      );
    } else if (email === 'manager@erp.com' && password === 'manager') {
      const user: User = { 
        id: 2, 
        email, 
        username: 'manager', 
        name: 'Store Manager', 
        role: 'Manager' 
      };
      return of(user).pipe(
        delay(1000),
        tap(u => this.setSession(u))
      );
    } else {
      return throwError(() => new Error('Invalid credentials'));
    }
  }

  register(data: any): Observable<any> {
    return of({ success: true }).pipe(delay(1000));
  }

  logout(): void {
    localStorage.removeItem('erp_user');
    this.currentUserSubject.next(null);
    this.loggedIn.next(false);
  }

  private setSession(user: User): void {
    localStorage.setItem('erp_user', JSON.stringify(user));
    this.currentUserSubject.next(user);
    this.loggedIn.next(true);
  }

  get currentUserValue(): User | null {
    return this.currentUserSubject.value;
  }
}
