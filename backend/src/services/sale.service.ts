import * as repository from '../repositories/sale.repository';
import { Sale } from '../types/sale';

function validate(data: Sale): void {
  if (!Number.isInteger(Number(data.carro_id)) || Number(data.carro_id) <= 0) throw new Error('Selecione um carro.');
  if (!Number.isInteger(Number(data.cliente_id)) || Number(data.cliente_id) <= 0) throw new Error('Selecione um cliente.');
  if (data.valor === undefined || data.valor === null || Number(data.valor) <= 0) throw new Error('Informe um valor de venda válido.');
}
export function listSales() { return repository.findAll(); }
export function getSale(id: number) { return repository.findById(id); }
export async function createSale(data: Sale) { validate(data); return repository.create({ ...data, carro_id: Number(data.carro_id), cliente_id: Number(data.cliente_id), valor: Number(data.valor) }); }
export function deleteSale(id: number) { return repository.remove(id); }
