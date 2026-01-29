
import { ApplicationConfig,importProvidersFrom } from '@angular/core';
import { provideRouter, Routes,RouterModule } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { RegisterComponent } from './pages/register/register';
import { UserListComponent } from './user-list';

const routes: Routes = [
  { path: 'register', component: RegisterComponent },
  { path: 'users', component: UserListComponent },
  { path: '', redirectTo: '', pathMatch: 'full' }
];

export const appConfig: ApplicationConfig = {
  providers: [
    // Zoneless satırını sildik, standart algılamaya döndük
    provideRouter(routes),
    provideHttpClient(),
    importProvidersFrom(RouterModule)
  ]
};