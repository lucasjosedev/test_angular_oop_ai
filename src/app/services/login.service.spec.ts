import { TestBed, fakeAsync, tick } from '@angular/core/testing';
import { LoginService, LoginResult } from './login.service';

describe('LoginService', () => {
  let service: LoginService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LoginService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return isLoggedIn() as false before any login', () => {
    expect(service.isLoggedIn()).toBeFalse();
  });

  it('should return success true for valid credentials', fakeAsync(() => {
    let result: LoginResult | undefined;
    service.login('admin@example.com', 'password123').subscribe(res => {
      result = res;
    });
    tick(1000);
    expect(result).toBeDefined();
    expect(result!.success).toBeTrue();
    expect(result!.message).toBe('Login successful');
  }));

  it('should return isLoggedIn() as true after successful login', fakeAsync(() => {
    service.login('admin@example.com', 'password123').subscribe();
    tick(1000);
    expect(service.isLoggedIn()).toBeTrue();
  }));

  it('should return success false for invalid email', fakeAsync(() => {
    let result: LoginResult | undefined;
    service.login('wrong@example.com', 'password123').subscribe(res => {
      result = res;
    });
    tick(1000);
    expect(result).toBeDefined();
    expect(result!.success).toBeFalse();
    expect(result!.message).toBe('Invalid email or password');
  }));

  it('should return success false for invalid password', fakeAsync(() => {
    let result: LoginResult | undefined;
    service.login('admin@example.com', 'wrong').subscribe(res => {
      result = res;
    });
    tick(1000);
    expect(result).toBeDefined();
    expect(result!.success).toBeFalse();
    expect(result!.message).toBe('Invalid email or password');
  }));

  it('should return success false for both invalid', fakeAsync(() => {
    let result: LoginResult | undefined;
    service.login('x@y.com', 'wrong').subscribe(res => {
      result = res;
    });
    tick(1000);
    expect(result).toBeDefined();
    expect(result!.success).toBeFalse();
    expect(result!.message).toBe('Invalid email or password');
  }));

  it('should return isLoggedIn() as false after logout', fakeAsync(() => {
    service.login('admin@example.com', 'password123').subscribe();
    tick(1000);
    expect(service.isLoggedIn()).toBeTrue();
    service.logout();
    expect(service.isLoggedIn()).toBeFalse();
  }));

  it('should simulate delay', fakeAsync(() => {
    let emitted = false;
    service.login('admin@example.com', 'password123').subscribe(() => {
      emitted = true;
    });
    expect(emitted).toBeFalse();
    tick(500);
    expect(emitted).toBeFalse();
    tick(500);
    expect(emitted).toBeTrue();
  }));
});
