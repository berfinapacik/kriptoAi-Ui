import { ApplicationConfig,importProvidersFrom } from '@angular/core';
import { provideRouter, Routes,RouterModule } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { RegisterComponent } from './pages/register/register';
import { UserListComponent } from './pages/User/user-list';
import { CryptoComponent } from './pages/Crypto/crypto';
import { HomeComponent } from './pages/home/home';
import { CryptoDetailComponent } from './crypto-detail/crypto-detail.component';


const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'crypto', component: CryptoComponent }, // Liste sayfası
  { path: 'crypto/:id', component: CryptoDetailComponent }, // 🚨 Yeni detay sayfası
  { path: 'register', component: RegisterComponent },
  { path: 'users', component: UserListComponent }
];
export const appConfig: ApplicationConfig = {
  providers: [
    // Zoneless satırını sildik, standart algılamaya döndük
    provideRouter(routes),
    provideHttpClient(),
    importProvidersFrom(RouterModule)
  ]
};