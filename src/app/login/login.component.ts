import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { MarketService } from '../services/market.service';

@Component({
  standalone: true,
  selector: 'app-login',
  templateUrl: './login.component.html'
})
export class LoginComponent {
  email = '';
  password = '';

  constructor(private authService: MarketService, private router: Router) {}

  onSubmit() {
    this.authService.login(this.email, this.password).subscribe(users => {
      if (users.length > 0) {
        // Login válido: salvar usuário e redirecionar
        localStorage.setItem('user', JSON.stringify(users[0]));
        this.router.navigate(['/acoes']); // Página da tabela de ações
      } else {
        alert('Email ou senha inválidos');
      }
    });
  }
}