import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { AuthInterceptor } from '../interceptors/auth.interceptor';

import { MenuItem } from '../models/user.model';
import { AuthorizeService } from './authorize.service';

describe('AuthorizeService', () => {
  let service: AuthorizeService;
  let http: HttpTestingController;

  beforeEach(() => {
    sessionStorage.setItem('accessToken', 'test-token');
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule, RouterTestingModule],
      providers: [{ provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true }]
    });
    service = TestBed.inject(AuthorizeService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    http.verify();
    sessionStorage.removeItem('accessToken');
  });

  it('should request authorized menu items from the backend', () => {
    const expectedMenu: MenuItem[] = [
      { label: 'Dashboard', icon: 'dashboard', route: '/dashboard' }
    ];
    let actualMenu: MenuItem[] | undefined;

    service.getMenueItems().subscribe(menuItems => actualMenu = menuItems);

    const request = http.expectOne('/Authorize/GetMenueItems');
    expect(request.request.method).toBe('GET');
    expect(request.request.headers.get('Authorization')).toBe('Bearer test-token');
    request.flush(expectedMenu);

    expect(actualMenu).toEqual(expectedMenu);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
