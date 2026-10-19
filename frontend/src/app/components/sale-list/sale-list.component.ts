import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Sale } from '../../models/sale.model';
import { SaleService } from '../../services/sale.service';
@Component({ selector: 'app-sale-list', standalone: true, imports: [CommonModule, RouterLink], templateUrl: './sale-list.component.html' })
export class SaleListComponent implements OnInit {
  sales: Sale[] = []; error = ''; loading = false;
  constructor(private service: SaleService) {}
  ngOnInit(): void { this.load(); }
  load(): void { this.loading = true; this.service.list().subscribe({ next: v => { this.sales = v; this.loading = false; }, error: e => { this.error = e.error?.error || 'Não foi possível carregar as vendas.'; this.loading = false; } }); }
  formatPrice(value: number): string { return Number(value).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }); }
  formatDate(value?: string): string { return value ? new Date(value).toLocaleDateString('pt-BR') : '-'; }
  remove(id: number): void { if (!confirm('Excluir esta venda? O carro voltará para disponível se não houver outra venda para ele.')) return; this.service.delete(id).subscribe({ next: () => this.load(), error: e => this.error = e.error?.error || 'Não foi possível excluir a venda.' }); }
}
