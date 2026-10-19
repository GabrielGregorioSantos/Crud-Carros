import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Car } from '../models/car.model';

@Injectable({ providedIn: 'root' })
export class CarService {
  private apiUrl = 'http://localhost:3000/api/cars';

  constructor(private http: HttpClient) {}

  list(filters?: { marca?: string; modelo?: string; status?: string }): Observable<Car[]> {
    let params = new HttpParams();
    if (filters?.marca) params = params.set('marca', filters.marca);
    if (filters?.modelo) params = params.set('modelo', filters.modelo);
    if (filters?.status) params = params.set('status', filters.status);
    return this.http.get<Car[]>(this.apiUrl, { params });
  }

  getById(id: number): Observable<Car> {
    return this.http.get<Car>(`${this.apiUrl}/${id}`);
  }

  create(car: Car): Observable<Car> {
    return this.http.post<Car>(this.apiUrl, car);
  }

  update(id: number, car: Car): Observable<Car> {
    return this.http.put<Car>(`${this.apiUrl}/${id}`, car);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
