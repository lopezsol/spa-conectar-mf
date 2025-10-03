declare module 'ngx-shared-storage' {
  export const sharedStorageService: any;
  export class SharedStorageService {
    setItem(key: string, value: any): void;
    getItemValue(key: string): any;
    getItemObservable(key: string): any;
  }
}

// types/ngx-shared-storage.d.ts
// declare module 'ngx-shared-storage' {
//   export class StateManager {
//     setValue(params: {
//       key: string;
//       value: any;
//       options?: {
//         lastModification?: Date;
//         layer?: string;
//       };
//     }): void;

//     getValue(params: {
//       key: string;
//       layer?: string;
//     }): any;
//   }

//   // Instancia singleton
//   export const stateManager: StateManager;
// }


