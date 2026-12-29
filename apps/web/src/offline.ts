import type { Doc } from "./model";
function db(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open("rme-autorizado", 1);
    req.onupgradeneeded = () =>
      req.result.createObjectStore("docs", { keyPath: "id" });
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}
async function run<T>(
  mode: IDBTransactionMode,
  op: (s: IDBObjectStore) => IDBRequest<T>,
): Promise<T> {
  const conn = await db();
  return new Promise((resolve, reject) => {
    const tx = conn.transaction("docs", mode);
    const req = op(tx.objectStore("docs"));
    tx.oncomplete = () => {
      conn.close();
      resolve(req.result);
    };
    tx.onabort = tx.onerror = () => {
      conn.close();
      reject(tx.error);
    };
  });
}
export const saved = () => run<Doc[]>("readonly", (s) => s.getAll());
export const saveDoc = (doc: Doc) => run("readwrite", (s) => s.put({...doc,savedAt:new Date().toISOString()}));
export const removeDoc = (id: string) => run("readwrite", (s) => s.delete(id));
