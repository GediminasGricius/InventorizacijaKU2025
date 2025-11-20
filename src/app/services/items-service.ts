import { Injectable } from '@angular/core';
import { Item } from '../models/item';
import { HttpClient } from '@angular/common/http';
import { map, tap } from 'rxjs';
import { AuthService } from './auth-service';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class ItemsService {
  private url="https://inventoriacijaku2025-default-rtdb.europe-west1.firebasedatabase.app/inventorization";

  public items:Item[]=[]; 

  constructor (private http:HttpClient, private authService:AuthService, private router:Router){

  }

  public getItems(){
    if (this.authService.idToken==''){
      this.router.navigate(["/login"]);

    }
    
    return this.http.get<{[key:string]:Item}>(this.url+".json", {
      params:{
        auth:this.authService.idToken
      }
    }).pipe(
      map((data)=>{
        const items:Item[]=[];
        for (let k in data){
          data[k].id=k;
          items.push(data[k]);
        }
        return items;
      }), 
      tap((data)=>{
        this.items=data;
      })
    );
  }

  public addItem(item:Item) {
    return this.http.post(this.url+".json", item, {
      params:{
        auth:this.authService.idToken
      }
    });
  }
}
