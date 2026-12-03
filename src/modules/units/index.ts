import { mongoProjectLookup } from "../projects/adapters/mongo-project.lookup";
import { createUnitService } from "./application/service";

export type {
  CreateUnitInput,
  ProjectReference,
  Unit,
  UnitStatus,
  UnitType,
} from "./domain/types";
export { UNIT_STATUSES, UNIT_TYPES, UnitError } from "./domain/types";
export type { ProjectLookup } from "../projects/ports/project_port";

/**
 * API pública del módulo Unidades.
 * Las páginas/API solo importan desde aquí.
 */
export const unitsService = createUnitService(mongoProjectLookup);
