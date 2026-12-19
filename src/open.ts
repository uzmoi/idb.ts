import { Idb } from "./idb";
import { IdbTransaction } from "./transaction";
import type { IdbMode } from "./types";
import { requestToPromise } from "./utils";

interface OpenIdbOptions<T> {
  blocked?(this: IDBOpenDBRequest, event: IDBVersionChangeEvent): void;
  upgrade?(
    this: IDBOpenDBRequest,
    idb: Idb<T, IdbMode.VersionChange>,
    tx: IdbTransaction<T, IdbMode.VersionChange>,
    event: IDBVersionChangeEvent,
  ): void;
  close?(this: void, event: Event): void;
  versionchange?(this: void, event: IDBVersionChangeEvent): void;
}

export const openIdb = async <T>(
  name: string,
  version: number,
  { blocked, upgrade, versionchange, close }: OpenIdbOptions<T> = {},
): Promise<Idb<T>> => {
  const req = indexedDB.open(name, version);

  if (blocked) {
    req.addEventListener("blocked", blocked);
  }

  if (upgrade) {
    req.addEventListener("upgradeneeded", (event) => {
      const idb = new Idb<T, IdbMode.VersionChange>(req.result);
      const tx = new IdbTransaction<T, IdbMode.VersionChange>(req.transaction!);
      upgrade.call(req, idb, tx, event);
    });
  }

  const db = await requestToPromise(req);

  if (close) {
    db.addEventListener("close", close);
  }

  if (versionchange) {
    db.addEventListener("versionchange", versionchange);
  }

  return new Idb(db);
};

interface DeleteIdbOptions {
  blocked?(this: IDBOpenDBRequest, event: IDBVersionChangeEvent): void;
}

export const deleteIdb = async (
  name: string,
  { blocked }: DeleteIdbOptions = {},
): Promise<void> => {
  const req = indexedDB.deleteDatabase(name);

  if (blocked) {
    req.addEventListener("blocked", blocked);
  }

  await requestToPromise(req);
};
