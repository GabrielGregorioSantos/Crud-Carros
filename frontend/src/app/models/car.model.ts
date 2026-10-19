export interface Car {
  id?: number;
  marca: string;
  modelo: string;
  ano: number;
  placa?: string | null;
  cor?: string | null;
  quilometragem?: number;
  preco?: number | null;
  combustivel?: string | null;
  cambio?: string | null;
  status?: string;
  criado_em?: string;
  atualizado_em?: string;
}
