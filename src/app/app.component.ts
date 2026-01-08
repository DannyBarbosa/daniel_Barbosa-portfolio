import { Component, AfterViewInit } from '@angular/core';
import { Chart, registerables } from 'chart.js';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';


Chart.register(...registerables);

interface Acao {
  empresa: string;
  ticker: string;
  dataCompra: string;
  quantidade: number;
  precoCompra: number;
  totalCompra: number;
  cotacaoAtual: number;
  valorAtual: number;
  variacaoPercentagem: number;
}

declare var bootstrap: any;

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements AfterViewInit {
  acoes: Acao[] = [];

  acaoSelecionada: Acao | null = null;
  quantidadeTransacao: number = 1;
  chart: Chart | undefined;

  totalCompra = 0;
  totalAtual = 0;
  variacaoTotal = 0;
  title: any;

  ngOnInit() {
    this.gerarCarteira();
  }

  ngAfterViewInit() {
    this.criarGrafico();
  }

  gerarCarteira() {
    const baseAcoes = [
      { empresa: 'Microsoft', ticker: 'MSFT', data: '01-05-2023', qtd: 50, pu: 10 },
      { empresa: 'Tesla', ticker: 'TSLA', data: '20-05-2023', qtd: 20, pu: 20 },
      { empresa: 'Apple', ticker: 'AAPL', data: '15-06-2023', qtd: 10, pu: 30 },
      { empresa: 'NVIDIA', ticker: 'NVDA', data: '10-04-2023', qtd: 30, pu: 18 },
      { empresa: 'Amazon', ticker: 'AMZN', data: '05-07-2023', qtd: 15, pu: 25 },
      { empresa: 'Meta', ticker: 'META', data: '18-02-2023', qtd: 18, pu: 22 },
      { empresa: 'Netflix', ticker: 'NFLX', data: '22-04-2023', qtd: 25, pu: 16 },
      { empresa: 'Nike', ticker: 'NKE', data: '30-05-2023', qtd: 40, pu: 14 },
      { empresa: 'Spotify', ticker: 'SPOT', data: '10-06-2023', qtd: 22, pu: 20 },
      { empresa: 'McDonald\'s', ticker: 'MCD', data: '25-06-2023', qtd: 12, pu: 35 },
      { empresa: 'Ford', ticker: 'F', data: '05-08-2023', qtd: 35, pu: 11 },
    ];

    this.totalCompra = 0;
    this.totalAtual = 0;

    this.acoes = baseAcoes.map(item => {
      const totalCompra = item.qtd * item.pu;

      const variacao = +(Math.random() * 45 - 20).toFixed(2); // entre -20% e +25%
      const cotacaoAtual = +(item.pu * (1 + variacao / 100)).toFixed(2);
      const valorAtual = +(cotacaoAtual * item.qtd).toFixed(2);

      this.totalCompra += totalCompra;
      this.totalAtual += valorAtual;

      return {
        empresa: item.empresa,
        ticker: item.ticker,
        dataCompra: item.data,
        quantidade: item.qtd,
        precoCompra: item.pu,
        totalCompra,
        cotacaoAtual,
        valorAtual,
        variacaoPercentagem: variacao
      };
    });

    this.variacaoTotal = +(((this.totalAtual - this.totalCompra) / this.totalCompra) * 100).toFixed(2);

    this.criarGrafico();
  }

  abrirCompraModal(acao: Acao) {
    this.acaoSelecionada = acao;
    this.quantidadeTransacao = 1;
    const modal = new bootstrap.Modal(document.getElementById('compraModal'));
    modal.show();
  }

  abrirVendaModal(acao: Acao) {
    this.acaoSelecionada = acao;
    this.quantidadeTransacao = 1;
    const modal = new bootstrap.Modal(document.getElementById('vendaModal'));
    modal.show();
  }

  confirmarCompra() {
    if (this.acaoSelecionada && this.quantidadeTransacao > 0) {
      this.acaoSelecionada.quantidade += this.quantidadeTransacao;
      this.acaoSelecionada.totalCompra = this.acaoSelecionada.quantidade * this.acaoSelecionada.precoCompra;
      this.acaoSelecionada.valorAtual = this.acaoSelecionada.quantidade * this.acaoSelecionada.cotacaoAtual;
      this.gerarCarteira();
    }
  }

  confirmarVenda() {
    if (this.acaoSelecionada && this.quantidadeTransacao > 0) {
      if (this.quantidadeTransacao > this.acaoSelecionada.quantidade) {
        alert('Você não possui essa quantidade.');
        return;
      }
      this.acaoSelecionada.quantidade -= this.quantidadeTransacao;
      this.acaoSelecionada.totalCompra = this.acaoSelecionada.quantidade * this.acaoSelecionada.precoCompra;
      this.acaoSelecionada.valorAtual = this.acaoSelecionada.quantidade * this.acaoSelecionada.cotacaoAtual;
      this.gerarCarteira();
    }
  }

  

  criarGrafico() {
    if (this.chart) this.chart.destroy();

    const labels = this.acoes.map(a => a.ticker);
    const compra = this.acoes.map(a => a.totalCompra);
    const atual = this.acoes.map(a => a.valorAtual);

    this.chart = new Chart('carteiraChart', {
      type: 'bar',
      data: {
        labels,
        datasets: [
          {
            label: 'Valor Atual (€)',
            data: atual,
            borderColor: 'rgb(16, 248, 35)',
            backgroundColor: 'rgba(40,167,69,0.7)',
            borderWidth: 1,
            barThickness: 35 
          }
        ]
      },
      options: {
        responsive: true,
        plugins: {
          title: {
            display: true,
            text: 'Carteira de Ações'
          }
        }
      }
    });
  }
}
