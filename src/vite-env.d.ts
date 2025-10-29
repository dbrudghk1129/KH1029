/// <reference types="vite/client" />

// TODO: refine types later
interface ImportMetaEnv {
  readonly VITE_API_BASE_URL?: string;
  readonly VITE_APPROVAL_ADMIN_URL?: string;
  readonly VITE_APPROVAL_ADMIN_TOKEN?: string;
  readonly VITE_USE_MOCK_API?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

