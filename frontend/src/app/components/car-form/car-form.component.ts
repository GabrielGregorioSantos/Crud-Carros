import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Car } from '../../models/car.model';
import { CarService } from '../../services/car.service';

@Component({
  selector: 'app-car-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './car-form.component.html'
})
export class CarFormComponent implements OnInit {
  car: Car = this.emptyCar();
  id?: number;
  error = '';
  saving = false;

  constructor(
    private carService: CarService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  private emptyCar(): Car {
    return {
      marca: '', modelo: '', ano: new Date().getFullYear(), placa: '', cor: '',
      quilometragem: 0, preco: null, combustivel: '', cambio: '', status: 'disponivel'
    };
  }

  ngOnInit(): void {
    const paramId = this.route.snapshot.paramMap.get('id');
    if (paramId) {
      this.id = Number(paramId);
      this.carService.getById(this.id).subscribe({
        next: car => this.car = car,
        error: err => this.error = err.error?.error || 'Não foi possível carregar o carro.'
      });
    }
  }

  save(): void {
    this.error = '';
    this.saving = true;
    const request = this.id
      ? this.carService.update(this.id, this.car)
      : this.carService.create(this.car);

    request.subscribe({
      next: () => this.router.navigate(['/']),
      error: err => {
        this.saving = false;
        this.error = err.error?.error || 'Não foi possível salvar o carro.';
      }
    });
  }
}
