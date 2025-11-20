import { HttpClient } from '@angular/common/http';
import { EventEmitter, Injectable } from '@angular/core';
import { AuthResponse } from '../models/authResponse';
import { tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiKey="AIzaSyAFv42Zx9o7xHEVsC0HY6Y2iaB6ulSQFzY";
  public idToken:string="";
  public onLoginStatusChanged=new EventEmitter();



  constructor (private httpClient:HttpClient){
     
    

  }

  private onLogin(idToken:string){
      this.idToken=idToken;
      this.onLoginStatusChanged.emit();
      

  }

  public signin(email:string, password:string){

    
      return this.httpClient.post<AuthResponse>('https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key='+this.apiKey, {
        email:email,
        password:password,
        returnSecureToken:true
      }).pipe(
        tap((data)=>{
          this.onLogin(data.idToken);
        })
      );   
  }


  public signup(email:string, password:string){
      return this.httpClient.post<AuthResponse>('https://identitytoolkit.googleapis.com/v1/accounts:signUp?key='+this.apiKey, {
              email:email,
              password:password,
              returnSecureToken:true
      }).pipe(
        tap((data)=>{
          this.onLogin(data.idToken);
        })
      );  
  }
  
}
