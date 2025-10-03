
import { BehaviorSubject, Observable } from 'rxjs';

interface StateBehaviour {
  setItem<T>(key: string, value: T): void;
  getItemValue<T>(key: string): T | undefined;
  getItemObservable<T>(key: string): Observable<T>;
  getAllKeys(): string[];
  removeItem(key: string): void;
  resetItem(key: string): void;
  resetAll(): void;
  removeAll(): void;
}

export class SharedStateService implements StateBehaviour {
  private readonly storage = new Map<string, BehaviorSubject<any>>();

  constructor() {
    console.log('SharedStorageService creado!');
  }

  setItem<T>(key: string, value: T): void {
    if (!this.storage.has(key)) {
      this.storage.set(key, new BehaviorSubject<T>(value));
    } else {
      this.storage.get(key).next(value);
    }
  }

  getItemValue<T>(key: string): T | undefined {
    console.log("libreria get: ", this.storage.get(key)?.getValue())
    return this.storage.get(key)?.getValue();
  }

  getItemObservable<T>(key: string): Observable<T> {
    if (!this.storage.has(key)) {
      this.storage.set(key, new BehaviorSubject<T>(undefined as unknown as T));
    }
    return this.storage.get(key).asObservable();
  }

  getAllKeys(): string[] {
    return Array.from(this.storage.keys());
  }

  removeItem(key: string): void {
    if (this.storage.has(key)) {
      this.storage.get(key).next(undefined);
      this.storage.delete(key);
      console.log(`SharedStorageService: key "${key}" eliminada`);
    }
  }

  resetItem(key: string): void {
    if (this.storage.has(key)) {
      this.storage.get(key).next(undefined);
      console.log(`SharedStorageService: key "${key}" reseteada`);
    }
  }

  resetAll(): void {
    this.storage.forEach((subject, key) => {
      subject.next(undefined);
    });
    console.log('SharedStorageService: valores reseteados a undefined');
  }

  removeAll(): void {
    this.resetAll()
    this.storage.clear();
    console.log('SharedStorageService: storage destruido');
  }

}

export const state = new SharedStateService();
