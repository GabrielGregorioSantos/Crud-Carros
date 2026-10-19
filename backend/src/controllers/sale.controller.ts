import { Request, Response, NextFunction } from 'express';
import * as service from '../services/sale.service';
function id(req: Request): number {
  const value = Number(req.params.id);
  if (!Number.isInteger(value) || value <= 0) throw new Error('ID da venda inválido.');
  return value;
}
export async function index(_req: Request, res: Response, next: NextFunction) { try { res.json(await service.listSales()); } catch (e) { next(e); } }
export async function show(req: Request, res: Response, next: NextFunction) {
  try { const sale = await service.getSale(id(req)); if (!sale) { res.status(404).json({ error: 'Venda não encontrada.' }); return; } res.json(sale); } catch (e) { next(e); }
}
export async function store(req: Request, res: Response, next: NextFunction) { try { res.status(201).json(await service.createSale(req.body)); } catch (e) { next(e); } }
export async function destroy(req: Request, res: Response, next: NextFunction) { try { await service.deleteSale(id(req)); res.status(204).send(); } catch (e) { next(e); } }
