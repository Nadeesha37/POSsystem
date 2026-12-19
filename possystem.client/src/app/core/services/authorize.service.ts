import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { MenuItem } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthorizeService {

  constructor(private http: HttpClient) {}

  getMenueItems(): Observable<MenuItem[]> {
    return this.http.get<MenuItem[]>('/Authorize/GetMenueItems');
  }
}
