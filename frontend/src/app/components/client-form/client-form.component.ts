import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Client } from '../../models/client.model';
import { ClientService } from '../../services/client.service';
@Component({ selector: 'app-client-form', standalone: true, imports: [CommonModule, FormsModule, RouterLink], templateUrl: './client-form.component.html' })
export class ClientFormComponent implements OnInit {
  client: Client = { nome: '', cpf: '', telefone: '', email: '' }; id?: number; error = ''; saving = false;
  constructor(private service: ClientService, private route: ActivatedRoute, private router: Router) {}
  ngOnInit(): void { const value = this.route.snapshot.paramMap.get('id'); if (value) { this.id = Number(value); this.service.getById(this.id).subscribe({ next: v => this.client = v, error: e => this.error = e.error?.error || 'Não foi possível carregar o cliente.' }); } }
  save(): void { this.error = ''; this.saving = true; const req = this.id ? this.service.update(this.id, this.client) : this.service.create(this.client); req.subscribe({ next: () => this.router.navigate(['/clientes']), error: e => { this.error = e.error?.error || 'Não foi possível salvar o cliente.'; this.saving = false; } }); }
}
