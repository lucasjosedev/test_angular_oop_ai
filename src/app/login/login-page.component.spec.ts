import { TestBed, ComponentFixture } from '@angular/core/testing';
import { Router } from '@angular/router';
import { of } from 'rxjs';
import { LoginPageComponent } from './login-page.component';
import { LoginService } from '../services/login.service';
import { AppInputComponent } from '../shared/app-input.component';
import { AppButtonComponent } from '../shared/app-button.component';

describe('LoginPageComponent', () => {
  let component: LoginPageComponent;
  let fixture: ComponentFixture<LoginPageComponent>;
  let mockLoginService: jasmine.SpyObj<LoginService>;
  let mockRouter: jasmine.SpyObj<Router>;

  beforeEach(async () => {
    mockLoginService = jasmine.createSpyObj('LoginService', ['login', 'isLoggedIn', 'logout']);
    mockRouter = jasmine.createSpyObj('Router', ['navigate']);

    await TestBed.configureTestingModule({
      imports: [LoginPageComponent, AppInputComponent, AppButtonComponent],
      providers: [
        { provide: LoginService, useValue: mockLoginService },
        { provide: Router, useValue: mockRouter }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(LoginPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have button disabled when email and password are empty', () => {
    expect(component.isFormValid).toBeFalse();
    const buttonEl = fixture.nativeElement.querySelector('.app-button');
    expect(buttonEl).toBeTruthy();
  });

  it('should have form valid with valid email and non-empty password', () => {
    component.email = 'test@example.com';
    component.password = 'password';
    fixture.detectChanges();
    expect(component.isFormValid).toBeTrue();
  });

  it('should show email validation error on blur with invalid email', () => {
    component.email = 'not-an-email';
    component.onEmailBlur();
    fixture.detectChanges();
    expect(component.emailValidationMessage).toBe('Please enter a valid email address');
  });

  it('should not show validation error for valid email', () => {
    component.email = 'test@example.com';
    component.onEmailBlur();
    fixture.detectChanges();
    expect(component.emailValidationMessage).toBeNull();
  });

  it('should not submit when form is invalid', () => {
    component.email = '';
    component.password = '';
    component.onSubmit();
    expect(mockLoginService.login).not.toHaveBeenCalled();
  });

  it('should navigate to /dashboard on successful login', () => {
    mockLoginService.login.and.returnValue(of({ success: true, message: 'Login successful' }));
    component.email = 'admin@example.com';
    component.password = 'password123';
    component.onSubmit();
    expect(mockLoginService.login).toHaveBeenCalledWith('admin@example.com', 'password123');
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/dashboard']);
  });

  it('should show error message on failed login', () => {
    mockLoginService.login.and.returnValue(of({ success: false, message: 'Invalid email or password' }));
    component.email = 'wrong@example.com';
    component.password = 'wrong';
    component.onSubmit();
    expect(component.errorMessage).toBe('Invalid email or password');
  });

  it('should clear error message when user starts typing email', () => {
    component.errorMessage = 'Some error';
    component.onEmailChange('test@example.com');
    expect(component.errorMessage).toBeNull();
  });

  it('should clear error message when user starts typing password', () => {
    component.errorMessage = 'Some error';
    component.onPasswordChange('password');
    expect(component.errorMessage).toBeNull();
  });

  it('should prevent duplicate submission while request is in progress', () => {
    mockLoginService.login.and.returnValue(of({ success: true, message: 'Login successful' }));
    component.email = 'admin@example.com';
    component.password = 'password123';
    component.isSubmitting = true;
    component.onSubmit();
    expect(mockLoginService.login).not.toHaveBeenCalled();
  });
});
