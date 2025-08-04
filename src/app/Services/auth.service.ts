import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

    private readonly apiUrl = environment.baseUrl;

  constructor(
    private http: HttpClient,
  
  ) {}

  public login(email: string, password: string): Observable<any> {
    const payload = {
      email: email,
      password: password,
    };
    return this.http.post<any>(`${this.apiUrl}/login-user`, payload);
  }
   public signup(payload:any): Observable<any> {
 
    return this.http.post<any>(`${this.apiUrl}/register-user`, payload);
  }
     public resetpassword(payload:any): Observable<any> {
 
    return this.http.post<any>(`${this.apiUrl}/reset-password`, payload);
  }
    public forgotpassword(payload:any): Observable<any> {
 
    return this.http.post<any>(`${this.apiUrl}/forgot-password`, payload);
  }
}
