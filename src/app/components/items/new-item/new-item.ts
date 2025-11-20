import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { AbstractControl, FormArray, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { ItemsService } from '../../../services/items-service';
import { Router } from '@angular/router';
import { error } from 'node:console';
import { map, Observable } from 'rxjs';

@Component({
  selector: 'app-new-item',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './new-item.html',
  styleUrl: './new-item.css'
})
export class NewItem {
  
  public newItemForm:FormGroup;
  public isLoading=false;
  public isError=false;
  public errorMessage="";

  
  constructor(private itemsService:ItemsService, private router:Router){
    this.newItemForm=new FormGroup({
      'inv_number':new FormControl(null, [Validators.required, Validators.minLength(4), Validators.maxLength(8), this.validateInvNumber, this.validateUniqueInvNumber], [NewItem.createUniqueInvNumberValidator(itemsService)]),
      'name':new FormControl(null,[Validators.required, Validators.minLength(4), Validators.maxLength(32)],[]),
      'locations':new FormArray([
        new FormControl(null, [Validators.required])
      ])
    });
  }

  public submitForm(){

    this.isLoading=true;
    this.isError=false;
    this.itemsService.addItem(this.newItemForm.value).subscribe({
      next:()=>{
        this.isLoading=false;
        this.router.navigate(['']);
      },
      error:()=>{
        this.isError=true;
        this.isLoading=false;
        this.errorMessage="Įvyko klaida įkeliant duomenis į serverį"
      }
    });
    
    console.log("OK");
    console.log("Saugoti duomenis");
    console.log(this.newItemForm.value);
    console.log(this.newItemForm.valid);

    

  }

  private validateInvNumber(control:FormControl):ValidationErrors | null{
   // console.log(control);
    if ( /^[0-9]*$/.test(control.value) ){
      return null;
    }
    return {error:"Neteisingas kodas"};
  }

  private validateUniqueInvNumber(control:FormControl):ValidationErrors | null{
   /* 
   const itemsService=inject(ItemsService);
    const items=itemsService.items;

    if ( items.some(i => i.inv_number == control.value )  ){
      return {error:"Toks įrašas egzistuoja"};
    }
*/
    return null;
  }

  static createUniqueInvNumberValidator(itemsService:ItemsService){
    return   (control: AbstractControl): Promise<ValidationErrors | null> | Observable<ValidationErrors | null>=>{
      return itemsService.getItems().pipe( 
        map((data)=>{
          if ( data.some(i=> i.inv_number == control.value)){
            console.log("Toks įrašas egzistuoja");
            return {
              error:"Toks įrašas egzistuoja"
            };
          }else{
            return null;
          }


          
        }));
    }

  }



  get locations(){
    return (this.newItemForm.get('locations') as FormArray).controls;
  }

  public addLocationField(){
    (this.newItemForm.get('locations') as FormArray).push(
        new FormControl(null, [Validators.required])
    );

  }

  public removeLocationField(){
    (this.newItemForm.get('locations') as FormArray).removeAt(-1);

  }

}
