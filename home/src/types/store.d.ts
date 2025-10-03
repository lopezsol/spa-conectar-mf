declare module '@prueba/store' {
  import { Observable } from 'rxjs';
  class PruebaStore {
    private readonly _state$;
    constructor(initialValue?: Record<string, any>);
    get state$(): Observable<Record<string, any>>;
    getSnapshot(): Record<string, any>;
    setItem(key: string, value: any): void;
    getItem<T>(key: string): T | undefined;
  }
  export const pruebaStore: PruebaStore;
}
