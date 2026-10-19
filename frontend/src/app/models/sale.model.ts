export interface Sale {
  id?: number;
  carro_id: number;
  cliente_id: number;
  valor: number;
  data_venda?: string;
  carro_marca?: string;
  carro_modelo?: string;
  carro_placa?: string | null;
  cliente_nome?: string;
  cliente_cpf?: string;
}
