import { Injectable, signal } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface User {
  name: string;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  user?: User;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private loggedIn = signal(false);

  isLoggedIn(): boolean {
    return this.loggedIn();
  }

  login(req: LoginRequest): Observable<LoginResponse> {
    const valid =
      req.email.includes('@') &&
      req.password.length >= 6 &&
      req.email === 'admin@test.com' &&
      req.password === '123456';

    if (valid) {
      this.loggedIn.set(true);
      return of({
        success: true,
        message: 'Login successful',
        user: { name: 'Admin' }
      }).pipe(delay(800));
    }

    return of({
      success: false,
      message: 'Invalid email or password'
    }).pipe(delay(800));
  }
}
