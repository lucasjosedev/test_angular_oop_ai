import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

export interface LoginResult {
  success: boolean;
  message: string;
}

@Injectable({
  providedIn: 'root'
})
export class LoginService {
  #isAuthenticated = false;

  login(email: string, password: string): Observable<LoginResult> {
    const isValid = email === 'admin@example.com' && password === 'password123';
    const result: LoginResult = isValid
      ? { success: true, message: 'Login successful' }
      : { success: false, message: 'Invalid email or password' };

    if (isValid) {
      this.#isAuthenticated = true;
    }

    return of(result).pipe(delay(this.#randomDelay()));
  }

  isLoggedIn(): boolean {
    return this.#isAuthenticated;
  }

  logout(): void {
    this.#isAuthenticated = false;
  }

  #randomDelay(): number {
    return 500 + Math.random() * 300;
  }
}
