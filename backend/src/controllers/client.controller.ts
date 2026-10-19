import { Request, Response, NextFunction } from 'express';
import * as service from '../services/client.service';

function id(req: Request): number {
  const value = Number(req.params.id);
  if (!Number.isInteger(value) || value <= 0) throw new Error('ID do cliente inválido.');
  return value;
}

export async function index(req: Request, res: Response, next: NextFunction) {
  try { res.json(await service.listClients(req.query.search?.toString())); } catch (e) { next(e); }
}
export async function show(req: Request, res: Response, next: NextFunction) {
  try {
    const client = await service.getClient(id(req));
    if (!client) { res.status(404).json({ error: 'Cliente não encontrado.' }); return; }
    res.json(client);
  } catch (e) { next(e); }
}
export async function store(req: Request, res: Response, next: NextFunction) {
  try { res.status(201).json(await service.createClient(req.body)); } catch (e) { next(e); }
}
export async function update(req: Request, res: Response, next: NextFunction) {
  try {
    const client = await service.updateClient(id(req), req.body);
    if (!client) { res.status(404).json({ error: 'Cliente não encontrado.' }); return; }
    res.json(client);
  } catch (e) { next(e); }
}
export async function destroy(req: Request, res: Response, next: NextFunction) {
  try { await service.deleteClient(id(req)); res.status(204).send(); } catch (e) { next(e); }
}
