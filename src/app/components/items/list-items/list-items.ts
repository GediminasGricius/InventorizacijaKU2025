import { Component } from '@angular/core';
import { ItemsService } from '../../../services/items-service';
import { Item } from '../../../models/item';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-list-items',
  imports: [CommonModule, FormsModule],
  templateUrl: './list-items.html',
  styleUrl: './list-items.css'
})
export class ListItems {


  public items:Item[]=[];
  public itemsList:Item[]=[];
  public isLoading=false;
  public isError=false;
  public errorMessage='';

  public filterName='';
  public filterInvNumber='';
  
  constructor (private itemsService:ItemsService){
    this.isLoading=true;
    this.itemsService.getItems().subscribe({
      next:(data)=>{      
        this.itemsList=data;
        this.isLoading=false;
        this.filterItems();
      },
      error:(data)=>{
        this.isLoading=false;
        this.isError=true;
        this.errorMessage="Užkraunant įrašus įvyko klaida";

      }
    })

  }


 
  public filterItems() {
    if (this.filterName!==''){
      console.log(this.filterName);
      console.log(this.itemsList);
      this.items=this.itemsList.filter((item)=>(item.name?.includes(this.filterName)));
      console.log(this.itemsList);  
    }else{
      this.items=this.itemsList;
    }

    if (this.filterInvNumber!==''){
      this.items=this.items.filter((item)=>( String(item.inv_number).includes(this.filterInvNumber)))
    }
 
    
  }

}
