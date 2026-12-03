import { getDatabase } from "@/lib/mongodb";
import type { Unit } from "../domain/types";

const COLLECTION = "units";

type UnitDocument = Omit<Unit, "_id"> & { _id?: unknown };

function toUnit(doc: UnitDocument & { _id: { toString(): string } }): Unit {
  return {
    _id: doc._id.toString(),
    projectId: doc.projectId,
    projectCodigo: doc.projectCodigo,
    projectName: doc.projectName,
    codigo: doc.codigo,
    tipo: doc.tipo,
    piso: doc.piso,
    area: doc.area,
    precio: doc.precio,
    moneda: doc.moneda,
    estado: doc.estado,
    createdAt: doc.createdAt,
    updatedAt: doc.updatedAt,
  };
}

export async function insertUnit(
  data: Omit<Unit, "_id">
): Promise<Unit> {
  const db = await getDatabase();
  const result = await db.collection(COLLECTION).insertOne(data);

  return toUnit({ ...data, _id: result.insertedId });
}

export async function findUnitByProjectAndCodigo(
  projectId: string,
  codigo: string
): Promise<Unit | null> {
  const db = await getDatabase();
  const doc = await db.collection(COLLECTION).findOne({
    projectId,
    codigo,
  });

  return doc ? toUnit(doc as UnitDocument & { _id: { toString(): string } }) : null;
}
