declare module 'ngx-shared-storage' {
  export const sharedStorageService: any;
  export class SharedStorageService {
    setItem(key: string, value: any): void;
    getItemValue(key: string): any;
    getItemObservable(key: string): any;
  }
}
