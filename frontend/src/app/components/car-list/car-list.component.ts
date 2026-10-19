import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Car } from '../../models/car.model';
import { CarService } from '../../services/car.service';

@Component({
  selector: 'app-car-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './car-list.component.html'
})
export class CarListComponent implements OnInit {
  cars: Car[] = [];
  search = '';
  status = '';
  error = '';
  loading = false;

  constructor(private carService: CarService) {}

  ngOnInit(): void { this.load(); }

  load(): void {
    this.loading = true;
    this.error = '';
    this.carService.list({ marca: this.search, status: this.status }).subscribe({
      next: cars => { this.cars = cars; this.loading = false; },
      error: err => {
        this.error = err.error?.error || 'Não foi possível carregar os carros.';
        this.loading = false;
      }
    });
  }

  remove(id: number): void {
    if (confirm('Deseja realmente excluir este carro?')) {
      this.carService.delete(id).subscribe({
        next: () => this.load(),
        error: err => this.error = err.error?.error || 'Não foi possível excluir o carro.'
      });
    }
  }

  formatPrice(value: number | null | undefined): string {
    if (value === null || value === undefined) return '-';
    return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  }
}
