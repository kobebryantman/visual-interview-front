declare module 'vue3-sfc-loader' {
  export interface ModuleOptions {
    moduleCache?: Record<string, any>
    getFile: (
      url: string
    ) => Promise<{ getContentData: (asBinary: boolean) => Promise<ArrayBuffer | string> | ArrayBuffer | string }>
    addStyle?: (textContent: string) => void
  }

  export function loadModule(url: string, options: ModuleOptions): Promise<any>
}

declare module 'vue3-sfc-loader/dist/vue3-sfc-loader.esm.js' {
  export * from 'vue3-sfc-loader'
}
