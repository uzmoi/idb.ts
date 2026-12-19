import { openIdb } from "..";
import { Kvs } from "./kvs";

const KVS_STORE_NAME = "kvs";

export const openKvs = async <T>(name: string): Promise<Kvs<T>> => {
  const idb = await openIdb<{ [KVS_STORE_NAME]: T }>(name, 1, {
    upgrade(idb) {
      idb.createObjectStore(KVS_STORE_NAME);
    },
  });

  return new Kvs(idb, KVS_STORE_NAME);
};

export { Kvs } from "./kvs";
