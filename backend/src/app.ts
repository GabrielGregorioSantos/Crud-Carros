import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import carRoutes from './routes/car.routes';
import clientRoutes from './routes/client.routes';
import saleRoutes from './routes/sale.routes';

const app = express();
app.use(cors());
app.use(express.json());
app.get('/api/health', (_req, res) => res.json({ ok: true, service: 'crud-carros-v2' }));
app.use('/api/cars', carRoutes);
app.use('/api/clients', clientRoutes);
app.use('/api/sales', saleRoutes);

app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err);
  if (err?.code === '23505') {
    const detail = String(err?.detail || '');
    if (detail.includes('placa')) return res.status(409).json({ error: 'A placa informada já está cadastrada.' });
    if (detail.includes('cpf')) return res.status(409).json({ error: 'O CPF informado já está cadastrado.' });
    if (detail.includes('email')) return res.status(409).json({ error: 'O e-mail informado já está cadastrado.' });
    return res.status(409).json({ error: 'Já existe um registro com esses dados únicos.' });
  }
  if (err?.code === '23503') return res.status(409).json({ error: 'Não é possível excluir este registro porque existem vendas relacionadas.' });
  if (err?.code === '23502') return res.status(400).json({ error: 'Preencha todos os campos obrigatórios.' });
  const message = err?.message || 'Erro interno no servidor';
  const status = /obrigatório|inválido|não pode|não encontrado|Selecione|Informe|vendido/.test(message) ? 400 : 500;
  res.status(status).json({ error: message });
});
export default app;
