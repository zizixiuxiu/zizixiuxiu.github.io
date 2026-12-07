/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_RESUME_PHONE?: string;
  readonly VITE_RESUME_WECHAT?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
