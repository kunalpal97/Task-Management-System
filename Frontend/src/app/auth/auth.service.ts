import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private API = 'http://localhost:8081/api/auth';

  constructor(private http: HttpClient) {}

  signup(name: string, email: string, password: string) {
  return this.http.post(
    `${this.API}/register`,
    { name, email, password },
    { responseType: 'text' } // 🔥 FIX
  );
}


  login(email: string, password: string) {
    return this.http.post<any>(`${this.API}/login`, {
      email,
      password
    });
  }

  saveToken(token: string) {
    localStorage.setItem('token', token);
  }

  getToken() {
    return localStorage.getItem('token');
  }

  logout() {
    localStorage.removeItem('token');
  }
}
