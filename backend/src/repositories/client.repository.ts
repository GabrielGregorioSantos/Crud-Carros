import pool from '../config/database';
import { Client } from '../types/client';

const COLUMNS = 'id, nome, cpf, telefone, email, criado_em';

export async function findAll(search?: string): Promise<Client[]> {
  const values: unknown[] = [];
  let query = `SELECT ${COLUMNS} FROM public.clientes WHERE 1=1`;
  if (search) {
    values.push(`%${search}%`);
    query += ` AND (nome ILIKE $1 OR cpf ILIKE $1 OR COALESCE(email, '') ILIKE $1)`;
  }
  query += ' ORDER BY id DESC';
  return (await pool.query(query, values)).rows;
}

export async function findById(id: number): Promise<Client | undefined> {
  return (await pool.query(`SELECT ${COLUMNS} FROM public.clientes WHERE id = $1`, [id])).rows[0];
}

export async function create(data: Client): Promise<Client> {
  return (await pool.query(
    `INSERT INTO public.clientes (nome, cpf, telefone, email)
     VALUES ($1, $2, $3, $4) RETURNING ${COLUMNS}`,
    [data.nome, data.cpf, data.telefone ?? null, data.email ?? null]
  )).rows[0];
}

export async function update(id: number, data: Client): Promise<Client | undefined> {
  return (await pool.query(
    `UPDATE public.clientes SET nome=$1, cpf=$2, telefone=$3, email=$4
     WHERE id=$5 RETURNING ${COLUMNS}`,
    [data.nome, data.cpf, data.telefone ?? null, data.email ?? null, id]
  )).rows[0];
}

export async function remove(id: number): Promise<void> {
  await pool.query('DELETE FROM public.clientes WHERE id = $1', [id]);
}
