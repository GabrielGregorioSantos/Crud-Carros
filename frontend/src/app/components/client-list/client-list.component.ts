import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Client } from '../../models/client.model';
import { ClientService } from '../../services/client.service';
@Component({ selector: 'app-client-list', standalone: true, imports: [CommonModule, FormsModule, RouterLink], templateUrl: './client-list.component.html' })
export class ClientListComponent implements OnInit {
  clients: Client[] = []; search = ''; error = ''; loading = false;
  constructor(private service: ClientService) {}
  ngOnInit(): void { this.load(); }
  load(): void { this.loading = true; this.service.list(this.search).subscribe({ next: v => { this.clients = v; this.loading = false; }, error: e => { this.error = e.error?.error || 'Não foi possível carregar os clientes.'; this.loading = false; } }); }
  remove(id: number): void { if (!confirm('Deseja realmente excluir este cliente?')) return; this.service.delete(id).subscribe({ next: () => this.load(), error: e => this.error = e.error?.error || 'Não foi possível excluir o cliente.' }); }
}
