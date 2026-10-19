export interface Client {
  id?: number;
  nome: string;
  cpf: string;
  telefone?: string | null;
  email?: string | null;
  criado_em?: string;
}
