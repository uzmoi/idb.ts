import type { Idb } from "../idb";
import type { IdbQuery } from "../store";

export class Kvs<T> {
  constructor(
    readonly idb: Idb<{ [store: string]: T }>,
    readonly storeName: string,
  ) {}

  private _objectStore() {
    return this.idb
      .transaction(this.storeName, "readwrite")
      .objectStore(this.storeName);
  }

  count(query: IdbQuery): Promise<number> {
    return this._objectStore().count(query);
  }

  async has(query: IdbQuery): Promise<boolean> {
    const value = await this.get(query);
    return value !== undefined;
  }

  get(query: IdbQuery): Promise<T | undefined> {
    return this._objectStore().get(query);
  }

  keys(query: IdbQuery): Promise<IDBValidKey[]> {
    return this._objectStore().getAllKeys(query);
  }

  values(query: IdbQuery): Promise<T[]> {
    return this._objectStore().getAll(query);
  }

  async set(key: IDBValidKey, value: T): Promise<void> {
    await this._objectStore().put(value, key);
  }

  async delete(query: IdbQuery): Promise<void> {
    await this._objectStore().delete(query);
  }

  async clear(): Promise<void> {
    await this._objectStore().clear();
  }
}
