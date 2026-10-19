# CRUD de Carros — Versão 2

Sistema integrado às tabelas reais do PostgreSQL/Supabase:
- `public.carros`
- `public.clientes`
- `public.vendas`

## Funcionalidades
- Carros: cadastrar, listar, buscar, editar e excluir.
- Clientes: cadastrar, listar, buscar, editar e excluir.
- Vendas: cadastrar, listar e excluir.
- Ao registrar uma venda, o carro passa para `vendido`.
- Ao excluir uma venda, o carro volta para `disponivel` se não houver outra venda para ele.
- Clientes e carros são escolhidos por nome/modelo na tela de venda; os IDs são gravados nos relacionamentos reais do banco.

## Execução

### Backend
```bash
cd backend
npm install
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm start
```

Acesse `http://localhost:4200`.

Crie `backend/.env` a partir de `.env.example` e informe a senha do PostgreSQL. Não coloque a senha no GitHub.
