import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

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

// Backend eken enne password nathuwa
export interface CreatedUser {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  username: string;
  roleId: number;
  locationIds: number[];
  isActive: boolean;
}

@Injectable({ providedIn: 'root' })
export class UserProfileService {
  private readonly url = '/UserProfile';

  constructor(private http: HttpClient) {}

  createUser(input: NewUserInput): Observable<CreatedUser> {
    return this.http.post<CreatedUser>(this.url, input).pipe(
      catchError((error: HttpErrorResponse) =>
        throwError(() => new Error(this.toMessage(error)))
      )
    );
  }

  private toMessage(error: HttpErrorResponse): string {
    if (error.status === 0) {
      return 'Cannot reach the server. Please try again.';
    }
    if (error.status === 409) {
      return error.error?.detail ?? 'This user already exists';
    }
    if (error.status === 400) {
      const errors = error.error?.errors as Record<string, string[]> | undefined;
      const first = errors ? Object.values(errors)[0]?.[0] : null;
      return first ?? 'Please check the entered details';
    }
    return 'Could not create the user. Please try again.';
  }
}
