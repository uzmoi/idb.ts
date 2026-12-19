import { IdbObjectStore } from "./store.ts";
import { IdbTransaction } from "./transaction.ts";
import type {
  IdbMode,
  IdbTransactionModeMap,
  IdbType,
  NormalizeObject,
} from "./types.ts";

export class Idb<
  out T,
  out Mode extends IdbMode = IdbMode.ReadWrite,
> implements IdbType<
  Omit<IDBDatabase, "createObjectStore" | "deleteObjectStore">
> {
  declare private readonly mode: Mode;
  constructor(private readonly _inner: IDBDatabase) {}

  get inner(): IDBDatabase {
    return this._inner;
  }

  get name(): string {
    return this._inner.name;
  }

  get version(): number {
    return this._inner.version;
  }

  get objectStoreNames(): DOMStringList {
    return this._inner.objectStoreNames;
  }

  close(): void {
    this._inner.close();
  }

  createObjectStore<StoreName extends Extract<keyof T, string>>(
    this: Idb<T, IdbMode.VersionChange>,
    name: StoreName,
    options?: IDBObjectStoreParameters,
  ): IdbObjectStore<T[StoreName], IdbMode.VersionChange> {
    return new IdbObjectStore(this._inner.createObjectStore(name, options));
  }

  deleteObjectStore(
    this: Idb<T, IdbMode.VersionChange>,
    name: Extract<keyof T, string>,
  ): void {
    this._inner.deleteObjectStore(name);
  }

  transaction<
    StoreName extends Extract<keyof T, string>,
    Mode extends Exclude<IDBTransactionMode, "versionchange"> = "readonly",
  >(
    storeNames: StoreName | Iterable<StoreName>,
    mode?: Mode,
    options?: IDBTransactionOptions,
  ): IdbTransaction<
    NormalizeObject<Pick<T, StoreName>>,
    IdbTransactionModeMap[Mode]
  > {
    return new IdbTransaction(
      this._inner.transaction(storeNames, mode, options),
    );
  }
}
