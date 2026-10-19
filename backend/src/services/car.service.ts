import * as repository from '../repositories/car.repository';
import { Car, CarFilters, CreateCarDTO } from '../types/car';

export function listCars(filters: CarFilters): Promise<Car[]> {
  return repository.findAll(filters);
}

export async function getCar(id: number): Promise<Car> {
  const car = await repository.findById(id);
  if (!car) throw new Error('Carro não encontrado');
  return car;
}

function validate(data: CreateCarDTO): void {
  if (!data.marca?.trim()) throw new Error('A marca é obrigatória');
  if (!data.modelo?.trim()) throw new Error('O modelo é obrigatório');
  if (!data.ano || data.ano < 1886) throw new Error('Ano do carro inválido');
  if (data.quilometragem !== undefined && data.quilometragem < 0) {
    throw new Error('A quilometragem não pode ser negativa');
  }
  if (data.preco !== undefined && data.preco !== null && data.preco < 0) {
    throw new Error('O preço não pode ser negativo');
  }
}

export async function createCar(data: CreateCarDTO): Promise<Car> {
  validate(data);
  return repository.create(data);
}

export async function updateCar(id: number, data: CreateCarDTO): Promise<Car> {
  await getCar(id);
  validate(data);
  const car = await repository.update(id, data);
  if (!car) throw new Error('Carro não encontrado');
  return car;
}

export async function patchCar(id: number, data: Partial<CreateCarDTO>): Promise<Car> {
  await getCar(id);
  const car = await repository.patch(id, data);
  if (!car) throw new Error('Carro não encontrado');
  return car;
}

export async function deleteCar(id: number): Promise<void> {
  await getCar(id);
  await repository.remove(id);
}
