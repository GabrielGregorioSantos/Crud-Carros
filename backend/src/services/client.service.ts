import * as repository from '../repositories/client.repository';
import { Client } from '../types/client';

function validate(data: Client): void {
  if (!data.nome?.trim()) throw new Error('Nome do cliente é obrigatório.');
  if (!data.cpf?.trim()) throw new Error('CPF do cliente é obrigatório.');
}

export function listClients(search?: string) { return repository.findAll(search); }
export function getClient(id: number) { return repository.findById(id); }
export async function createClient(data: Client) { validate(data); return repository.create(data); }
export async function updateClient(id: number, data: Client) { validate(data); return repository.update(id, data); }
export function deleteClient(id: number) { return repository.remove(id); }
