import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { LoginRequest, UserRequest } from '../model/user.model';

@Injectable({ providedIn: 'root' })
export class UsersService {
  private baseurl = 'http://fenw.etsisi.upm.es:4500/users';
  protected http = inject(HttpClient);

  login(login: LoginRequest): Observable<any> {
    const params = new HttpParams().set('username', login.username).set('password', login.password);
    return this.http.get(`${this.baseurl}/login`, { params, observe: 'response' });
  }

  getUserExists(username: string): Observable<any> {
    return this.http.get(`${this.baseurl}/${username}`);
  }

  createUser(user: UserRequest): Observable<any> {
    const body = new HttpParams()
      .set('username', user.username)
      .set('email', user.email)
      .set('password', user.password);

    return this.http.post(this.baseurl, body);
  }
}
