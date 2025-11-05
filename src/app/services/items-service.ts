import { Injectable } from '@angular/core';
import { Item } from '../models/item';
import { HttpClient } from '@angular/common/http';
import { map, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ItemsService {
  private url="https://inventoriacijaku2025-default-rtdb.europe-west1.firebasedatabase.app/inventorization";

  constructor (private http:HttpClient){

  }

  public getItems(){
    return this.http.get<{[key:string]:Item}>(this.url+".json").pipe(
      map((data)=>{
        const items:Item[]=[];
        for (let k in data){
          data[k].id=k;
          items.push(data[k]);
        }
        return items;
      })
    );
  }

  public addItem(item:Item) {
    return this.http.post(this.url+".json", item);
  }
}
