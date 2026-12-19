import { Idb } from "./idb";
import { requestToPromise } from "./utils";

export const openIdb = async <T>(
  name: string,
  version: number,
): Promise<Idb<T>> => {
  const req = indexedDB.open(name, version);
  return new Idb(await requestToPromise(req));
};

export const deleteIdb = async (name: string): Promise<void> => {
  const req = indexedDB.deleteDatabase(name);
  await requestToPromise(req);
};
