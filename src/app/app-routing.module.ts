import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { AppComponent } from './app.component'; // ou substitui pelo teu componente principal

const routes: Routes = [
  { path: '', component: LoginComponent }, // Página inicial = login
  { path: 'app', component: AppComponent }, // Após login, vai para aqui
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}