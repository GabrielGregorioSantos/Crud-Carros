# CRUD de Carros — Versão 2

Sistema integrado às tabelas reais do PostgreSQL/Supabase:
- `public.carros`
- `public.clientes`
- `public.vendas`

## Funcionalidades

### Carros
Cadastro, listagem, busca, edição e exclusão.

### Clientes
Cadastro, listagem, busca, edição e exclusão. CPF e e-mail respeitam as restrições UNIQUE do banco.

### Vendas
Cadastro e listagem de vendas. A tela permite escolher cliente e carro disponível. Ao registrar uma venda, o carro passa para `vendido`. Ao excluir a venda, ele volta para `disponivel` se não houver outra venda para o mesmo carro.

## Banco
O projeto usa a conexão informada no `.env` e não recria nem altera as tabelas.

## Execução

Backend:
```bash
cd backend
npm install
npm run dev
```

Frontend:
```bash
cd frontend
npm install
npm start
```

Acesse `http://localhost:4200`.

Crie `backend/.env` a partir de `.env.example` e coloque a senha do PostgreSQL. Não envie a senha ao GitHub.
