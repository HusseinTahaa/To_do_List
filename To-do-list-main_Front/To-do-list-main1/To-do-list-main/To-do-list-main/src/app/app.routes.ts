import { Routes } from '@angular/router';
import { LoginComponent } from './login/login';
import { RegisterComponent } from './register/register';
 import { Todolist } from './todolist/todolist';  
import { HeaderComponent } from './header/header.component'; 
export const routes: Routes = [
    { path: 'login', component: LoginComponent },
    { path: 'register', component: RegisterComponent },
    { path: 'todolist', component: Todolist },
 // { path: '', redirectTo: 'login', pathMatch: 'full' } 
   { path: '', component: HeaderComponent },            
];
