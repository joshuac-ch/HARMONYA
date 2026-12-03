
import type { ProjectLookup } from "../../projects/ports/project_port";
import { findUnitByProjectAndCodigo, insertUnit } from "../infrastructure/repository";
import {
  UNIT_STATUSES,
  UNIT_TYPES,
  UnitError,
  type CreateUnitInput,
  type Unit,
  type UnitStatus,
  type UnitType,
} from "../domain/types";

function isUnitType(value: unknown): value is UnitType {
  return typeof value === "string" && UNIT_TYPES.includes(value as UnitType);
}

function isUnitStatus(value: unknown): value is UnitStatus {
  return typeof value === "string" && UNIT_STATUSES.includes(value as UnitStatus);
}

export function createUnitService(projects: ProjectLookup) {
  return {
    async create(input: CreateUnitInput): Promise<Unit> {
      const codigo = input.codigo?.trim();
      if (!codigo) {
        throw new UnitError("codigo es requerido", 400, "UNIT_CODIGO_REQUIRED");
      }

      if (!isUnitType(input.tipo)) {
        throw new UnitError(
          `tipo inválido. Usa: ${UNIT_TYPES.join(", ")}`,
          400,
          "UNIT_TIPO_INVALID"
        );
      }

      if (typeof input.area !== "number" || input.area <= 0) {
        throw new UnitError("area debe ser un número mayor a 0", 400, "UNIT_AREA_INVALID");
      }

      if (typeof input.precio !== "number" || input.precio < 0) {
        throw new UnitError("precio debe ser un número >= 0", 400, "UNIT_PRECIO_INVALID");
      }

      const estado: UnitStatus = input.estado ?? "disponible";
      if (!isUnitStatus(estado)) {
        throw new UnitError(
          `estado inválido. Usa: ${UNIT_STATUSES.join(", ")}`,
          400,
          "UNIT_ESTADO_INVALID"
        );
      }

      const project = input.projectId
        ? await projects.findById(input.projectId)
        : input.projectCodigo
          ? await projects.findByCodigo(input.projectCodigo.trim())
          : null;

      if (!project) {
        throw new UnitError(
          "Proyecto no encontrado. Envía projectId o projectCodigo válido",
          404,
          "PROJECT_NOT_FOUND"
        );
      }

      const duplicated = await findUnitByProjectAndCodigo(project.id, codigo);
      if (duplicated) {
        throw new UnitError(
          `Ya existe la unidad ${codigo} en el proyecto ${project.codigo}`,
          409,
          "UNIT_DUPLICATE"
        );
      }

      const now = new Date();

      return insertUnit({
        projectId: project.id,
        projectCodigo: project.codigo,
        projectName: project.name,
        codigo,
        tipo: input.tipo,
        piso: input.piso,
        area: input.area,
        precio: input.precio,
        moneda: input.moneda?.trim() || project.codigo,
        estado,
        createdAt: now,
        updatedAt: now,
      });
    },
  };
}
