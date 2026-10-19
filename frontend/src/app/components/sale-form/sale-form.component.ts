import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Car } from '../../models/car.model';
import { Client } from '../../models/client.model';
import { CarService } from '../../services/car.service';
import { ClientService } from '../../services/client.service';
import { SaleService } from '../../services/sale.service';
import { Sale } from '../../models/sale.model';
@Component({ selector: 'app-sale-form', standalone: true, imports: [CommonModule, FormsModule, RouterLink], templateUrl: './sale-form.component.html' })
export class SaleFormComponent implements OnInit {
  cars: Car[] = []; clients: Client[] = []; error = ''; saving = false;
  sale: Sale = { carro_id: 0, cliente_id: 0, valor: 0 };
  constructor(private carsService: CarService, private clientsService: ClientService, private service: SaleService, private router: Router) {}
  ngOnInit(): void {
    this.carsService.list({ status: 'disponivel' }).subscribe({ next: v => this.cars = v, error: e => this.error = e.error?.error || 'Não foi possível carregar os carros.' });
    this.clientsService.list().subscribe({ next: v => this.clients = v, error: e => this.error = e.error?.error || 'Não foi possível carregar os clientes.' });
  }
  save(): void { this.error = ''; this.saving = true; this.service.create(this.sale).subscribe({ next: () => this.router.navigate(['/vendas']), error: e => { this.error = e.error?.error || 'Não foi possível registrar a venda.'; this.saving = false; } }); }
}
