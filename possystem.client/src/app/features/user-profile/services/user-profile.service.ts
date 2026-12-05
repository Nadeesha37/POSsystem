import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';

export interface NewUserInput {
  firstName: string;
  lastName: string;
  address1: string;
  address2: string;
  address3: string;
  address4: string;
  phone1: string;
  phone2: string;
  email: string;
  postalCode: string;
  designation: string;
  employeeId: string;
  roleId: number;
  locationIds: number[];
  username: string;
  password: string;
  requireNewPassword: boolean;
  emailDetails: boolean;
  isActive: boolean;
  photoUrl: string | null;
}

export interface UserProfile extends NewUserInput {
  id: number;
}

// BACKEND eka awama array eka ain karala, createUser eka HttpClient call ekakata wenas karanna.
// Method name saha return type (Observable) ehemmama thiyena nisa component eka wenas wenna oni na.
@Injectable({ providedIn: 'root' })
export class UserProfileService {
  private users: UserProfile[] = [];
  private nextId = 1;

  createUser(input: NewUserInput): Observable<UserProfile> {
    const username = input.username.trim().toLowerCase();
    const email = input.email.trim().toLowerCase();

    if (this.users.some(u => u.username.toLowerCase() === username)) {
      return throwError(() => new Error('This username is already taken'));
    }
    if (this.users.some(u => u.email.toLowerCase() === email)) {
      return throwError(() => new Error('A user with this email already exists'));
    }

    const user: UserProfile = { ...input, id: this.nextId++ };
    this.users.push(user);
    return of({ ...user });
  }
}
