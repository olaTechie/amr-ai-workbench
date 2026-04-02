import { openDB, type IDBPDatabase } from "idb";
import type { Study } from "./types";

const DB_NAME = "amr-workbench";
const DB_VERSION = 1;
const STORE_EDITS = "edits";
const STORE_META = "meta";

async function getDb(): Promise<IDBPDatabase> {
  return openDB(DB_NAME, DB_VERSION, {
    upgrade(db) {
      if (!db.objectStoreNames.contains(STORE_EDITS)) {
        db.createObjectStore(STORE_EDITS, { keyPath: "study_id" });
      }
      if (!db.objectStoreNames.contains(STORE_META)) {
        db.createObjectStore(STORE_META);
      }
    },
  });
}

export async function saveEdit(studyId: number, changes: Partial<Study>): Promise<void> {
  const db = await getDb();
  const existing = (await db.get(STORE_EDITS, studyId)) || { study_id: studyId };
  await db.put(STORE_EDITS, { ...existing, ...changes, study_id: studyId });
}

export async function getAllEdits(): Promise<Record<number, Partial<Study>>> {
  const db = await getDb();
  const all = await db.getAll(STORE_EDITS);
  const map: Record<number, Partial<Study>> = {};
  for (const edit of all) {
    map[edit.study_id] = edit;
  }
  return map;
}

export async function clearEdits(): Promise<void> {
  const db = await getDb();
  await db.clear(STORE_EDITS);
}

export async function getEditCount(): Promise<number> {
  const db = await getDb();
  return db.count(STORE_EDITS);
}

export async function saveMeta(key: string, value: string): Promise<void> {
  const db = await getDb();
  await db.put(STORE_META, value, key);
}

export async function getMeta(key: string): Promise<string | undefined> {
  const db = await getDb();
  return db.get(STORE_META, key);
}
