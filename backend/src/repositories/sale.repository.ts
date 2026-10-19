import pool from '../config/database';
import { Sale } from '../types/sale';

const SELECT = `
SELECT v.id, v.carro_id, v.cliente_id, v.valor, v.data_venda,
       c.marca AS carro_marca, c.modelo AS carro_modelo, c.placa AS carro_placa,
       cl.nome AS cliente_nome, cl.cpf AS cliente_cpf
FROM public.vendas v
JOIN public.carros c ON c.id = v.carro_id
JOIN public.clientes cl ON cl.id = v.cliente_id`;

export async function findAll(): Promise<Sale[]> {
  return (await pool.query(`${SELECT} ORDER BY v.id DESC`)).rows;
}
export async function findById(id: number): Promise<Sale | undefined> {
  return (await pool.query(`${SELECT} WHERE v.id = $1`, [id])).rows[0];
}
export async function create(data: Sale): Promise<Sale> {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const car = await client.query(`SELECT id, status FROM public.carros WHERE id = $1 FOR UPDATE`, [data.carro_id]);
    if (!car.rows[0]) throw new Error('Carro não encontrado.');
    if (car.rows[0].status === 'vendido') throw new Error('Este carro já está vendido.');
    const customer = await client.query(`SELECT id FROM public.clientes WHERE id = $1`, [data.cliente_id]);
    if (!customer.rows[0]) throw new Error('Cliente não encontrado.');
    const inserted = await client.query(
      `INSERT INTO public.vendas (carro_id, cliente_id, valor)
       VALUES ($1, $2, $3) RETURNING id`,
      [data.carro_id, data.cliente_id, data.valor]
    );
    await client.query(
      `UPDATE public.carros SET status = 'vendido', atualizado_em = CURRENT_TIMESTAMP WHERE id = $1`,
      [data.carro_id]
    );
    await client.query('COMMIT');
    return (await findById(inserted.rows[0].id))!;
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally { client.release(); }
}
export async function remove(id: number): Promise<void> {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const sale = await client.query('SELECT carro_id FROM public.vendas WHERE id = $1 FOR UPDATE', [id]);
    if (!sale.rows[0]) throw new Error('Venda não encontrada.');
    await client.query('DELETE FROM public.vendas WHERE id = $1', [id]);
    await client.query(
      `UPDATE public.carros SET status = 'disponivel', atualizado_em = CURRENT_TIMESTAMP
       WHERE id = $1 AND NOT EXISTS (SELECT 1 FROM public.vendas WHERE carro_id = $1)`,
      [sale.rows[0].carro_id]
    );
    await client.query('COMMIT');
  } catch (error) { await client.query('ROLLBACK'); throw error; }
  finally { client.release(); }
}
