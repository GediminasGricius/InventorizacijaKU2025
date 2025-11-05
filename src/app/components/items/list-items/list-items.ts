import { Component } from '@angular/core';
import { ItemsService } from '../../../services/items-service';
import { Item } from '../../../models/item';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-list-items',
  imports: [CommonModule],
  templateUrl: './list-items.html',
  styleUrl: './list-items.css'
})
export class ListItems {


  public items:Item[]=[];
  public isLoading=false;
  public isError=false;
  public errorMessage='';
  
  constructor (private itemsService:ItemsService){
    this.isLoading=true;
    this.itemsService.getItems().subscribe({
      next:(data)=>{      
        this.items=data;
        this.isLoading=false;
      },
      error:(data)=>{
        this.isLoading=false;
        this.isError=true;
        this.errorMessage="Užkraunant įrašus įvyko klaida";

      }
    })

  }

}
