import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';


@Injectable({
  providedIn: 'root'
})
export class AuthService {

  env = environment.apiUrl

  constructor(private http:HttpClient ){}

  loggin(user:any,pass:any):Observable<any>{
    return this.http.post(this.env + "auth/login", {username: user , password:pass});
  }
  
}
