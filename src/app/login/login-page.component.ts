import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { take } from 'rxjs/operators';
import { AppInputComponent } from '../shared/app-input.component';
import { AppButtonComponent } from '../shared/app-button.component';
import { LoginService } from '../services/login.service';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [AppInputComponent, AppButtonComponent],
  templateUrl: './login-page.component.html',
  styleUrl: './login-page.component.sass'
})
export class LoginPageComponent {
  email = '';
  password = '';
  isSubmitting = false;
  errorMessage: string | null = null;
  emailTouched = false;

  constructor(
    private loginService: LoginService,
    private router: Router
  ) {}

  get isFormValid(): boolean {
    return this.email.trim().length > 0 && this.password.length > 0 && this.isEmailValid(this.email);
  }

  get emailValidationMessage(): string | null {
    if (!this.emailTouched || this.email.length === 0) {
      return null;
    }
    return this.isEmailValid(this.email) ? null : 'Please enter a valid email address';
  }

  onEmailChange(value: string): void {
    this.email = value;
    this.errorMessage = null;
  }

  onPasswordChange(value: string): void {
    this.password = value;
    this.errorMessage = null;
  }

  onEmailBlur(): void {
    this.emailTouched = true;
  }

  onSubmit(): void {
    if (!this.isFormValid || this.isSubmitting) {
      return;
    }

    this.isSubmitting = true;
    this.loginService.login(this.email.trim(), this.password)
      .pipe(take(1))
      .subscribe(result => {
        this.isSubmitting = false;
        if (result.success) {
          this.router.navigate(['/dashboard']);
        } else {
          this.errorMessage = result.message;
        }
      });
  }

  private isEmailValid(email: string): boolean {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email.trim());
  }
}
