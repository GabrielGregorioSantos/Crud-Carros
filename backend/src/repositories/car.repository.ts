import pool from '../config/database';
import { Car, CarFilters, CreateCarDTO } from '../types/car';

const CAR_COLUMNS = `
  id, marca, modelo, ano, placa, cor, quilometragem, preco,
  combustivel, cambio, status, criado_em, atualizado_em
`;

export async function findAll(filters: CarFilters = {}): Promise<Car[]> {
  let query = `SELECT ${CAR_COLUMNS} FROM public.carros WHERE 1=1`;
  const values: unknown[] = [];

  if (filters.marca) {
    values.push(`%${filters.marca}%`);
    query += ` AND marca ILIKE $${values.length}`;
  }

  if (filters.modelo) {
    values.push(`%${filters.modelo}%`);
    query += ` AND modelo ILIKE $${values.length}`;
  }

  if (filters.status) {
    values.push(filters.status);
    query += ` AND status = $${values.length}`;
  }

  query += ' ORDER BY id DESC';
  return (await pool.query(query, values)).rows;
}

export async function findById(id: number): Promise<Car | undefined> {
  return (await pool.query(
    `SELECT ${CAR_COLUMNS} FROM public.carros WHERE id = $1`,
    [id]
  )).rows[0];
}

export async function create(data: CreateCarDTO): Promise<Car> {
  const result = await pool.query(
    `INSERT INTO public.carros
      (marca, modelo, ano, placa, cor, quilometragem, preco, combustivel, cambio, status)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, COALESCE($10, 'disponivel'))
     RETURNING ${CAR_COLUMNS}`,
    [
      data.marca,
      data.modelo,
      data.ano,
      data.placa ?? null,
      data.cor ?? null,
      data.quilometragem ?? 0,
      data.preco ?? null,
      data.combustivel ?? null,
      data.cambio ?? null,
      data.status ?? null
    ]
  );
  return result.rows[0];
}

export async function update(id: number, data: CreateCarDTO): Promise<Car | undefined> {
  const result = await pool.query(
    `UPDATE public.carros SET
      marca = $1,
      modelo = $2,
      ano = $3,
      placa = $4,
      cor = $5,
      quilometragem = $6,
      preco = $7,
      combustivel = $8,
      cambio = $9,
      status = $10,
      atualizado_em = CURRENT_TIMESTAMP
     WHERE id = $11
     RETURNING ${CAR_COLUMNS}`,
    [
      data.marca,
      data.modelo,
      data.ano,
      data.placa ?? null,
      data.cor ?? null,
      data.quilometragem ?? 0,
      data.preco ?? null,
      data.combustivel ?? null,
      data.cambio ?? null,
      data.status ?? 'disponivel',
      id
    ]
  );
  return result.rows[0];
}

export async function patch(id: number, fields: Partial<CreateCarDTO>): Promise<Car | undefined> {
  const allowed = [
    'marca', 'modelo', 'ano', 'placa', 'cor', 'quilometragem',
    'preco', 'combustivel', 'cambio', 'status'
  ] as const;

  const keys = Object.keys(fields).filter(key =>
    allowed.includes(key as typeof allowed[number])
  ) as (typeof allowed[number])[];

  if (!keys.length) return findById(id);

  const values = keys.map(key => fields[key]);
  const sets = keys.map((key, index) => `${key} = $${index + 1}`).join(', ');
  values.push(id);

  const result = await pool.query(
    `UPDATE public.carros
     SET ${sets}, atualizado_em = CURRENT_TIMESTAMP
     WHERE id = $${values.length}
     RETURNING ${CAR_COLUMNS}`,
    values
  );

  return result.rows[0];
}

export async function remove(id: number): Promise<void> {
  await pool.query('DELETE FROM public.carros WHERE id = $1', [id]);
}
