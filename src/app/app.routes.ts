import { Routes } from '@angular/router';
import { ListItems } from './components/items/list-items/list-items';
import { NewItem } from './components/items/new-item/new-item';
import { LoginForm } from './components/login-form/login-form';

export const routes: Routes = [
    {path:"", component:ListItems},
    {path:"new", component:NewItem},
    {path:"login", component:LoginForm}


];
