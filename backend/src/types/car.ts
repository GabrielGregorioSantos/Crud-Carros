export interface Car {
  id: number;
  marca: string;
  modelo: string;
  ano: number;
  placa: string | null;
  cor: string | null;
  quilometragem: number;
  preco: number | null;
  combustivel: string | null;
  cambio: string | null;
  status: string;
  criado_em: string;
  atualizado_em: string;
}

export interface CreateCarDTO {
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
}

export type UpdateCarDTO = CreateCarDTO;

export interface CarFilters {
  marca?: string;
  modelo?: string;
  status?: string;
}
