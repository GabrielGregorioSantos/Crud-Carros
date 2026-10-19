import { Request, Response, NextFunction } from 'express';
import * as service from '../services/car.service';

function idFromRequest(req: Request): number {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) throw new Error('ID do carro inválido');
  return id;
}

export async function index(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    res.json(await service.listCars({
      marca: req.query.marca?.toString(),
      modelo: req.query.modelo?.toString(),
      status: req.query.status?.toString()
    }));
  } catch (error) { next(error); }
}

export async function show(req: Request, res: Response, next: NextFunction): Promise<void> {
  try { res.json(await service.getCar(idFromRequest(req))); }
  catch (error) { next(error); }
}

export async function store(req: Request, res: Response, next: NextFunction): Promise<void> {
  try { res.status(201).json(await service.createCar(req.body)); }
  catch (error) { next(error); }
}

export async function update(req: Request, res: Response, next: NextFunction): Promise<void> {
  try { res.json(await service.updateCar(idFromRequest(req), req.body)); }
  catch (error) { next(error); }
}

export async function patch(req: Request, res: Response, next: NextFunction): Promise<void> {
  try { res.json(await service.patchCar(idFromRequest(req), req.body)); }
  catch (error) { next(error); }
}

export async function destroy(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    await service.deleteCar(idFromRequest(req));
    res.status(204).send();
  } catch (error) { next(error); }
}
