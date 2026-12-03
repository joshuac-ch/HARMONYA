export type { ProjectReference } from "../../projects/domain/types";

export const UNIT_TYPES = [
  "departamento",
  "lote",
  "oficina",
  "estacionamiento",
  "otro",
] as const;

export const UNIT_STATUSES = [
  "disponible",
  "reservado",
  "vendido",
] as const;

export type UnitType = (typeof UNIT_TYPES)[number];
export type UnitStatus = (typeof UNIT_STATUSES)[number];

/** Referencia mínima que Unidades necesita de Proyectos. */


export interface Unit {
  _id: string;
  projectId: string;
  projectCodigo: string;
  projectName: string;
  codigo: string;
  tipo: UnitType;
  piso?: number;
  area: number;
  precio: number;
  moneda: string;
  estado: UnitStatus;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateUnitInput {
  projectId?: string;
  projectCodigo?: string;
  codigo: string;
  tipo: UnitType;
  piso?: number;
  area: number;
  precio: number;
  moneda?: string;
  estado?: UnitStatus;
}

export class UnitError extends Error {
  constructor(
    message: string,
    public readonly status: number,
    public readonly code: string
  ) {
    super(message);
    this.name = "UnitError";
  }
}
