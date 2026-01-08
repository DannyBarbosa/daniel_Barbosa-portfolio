import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

interface Acao {
  id: number;
  nome: string;
  preco: number;
  variacao: number;
}

@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  acoes: Acao[] = [
    { id: 1, nome: 'Ação A', preco: 10.5, variacao: 2.3 },
    { id: 2, nome: 'Ação B', preco: 7.8, variacao: -1.5 },
    // mais ações aqui...
  ];

  comprarAcao(acao: Acao) {
    alert(`Comprar ação: ${acao.nome} por ${acao.preco.toFixed(2)} €`);
    // aqui você pode abrir um modal ou processar a compra
  }

  editarAcao(acao: Acao) {
    alert(`Editar ação: ${acao.nome}`);
    // aqui você pode abrir um formulário para editar a ação
  }
}
