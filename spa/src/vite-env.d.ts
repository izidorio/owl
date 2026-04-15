/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_APP_TITLE: string;
  readonly VITE_APP_NAME: string;
  readonly VITE_API_URL: string;
  readonly VITE_SPA_URL: string;
  readonly VITE_SEO_TITLE: string;
  readonly VITE_S3_BUCKET: string;
  readonly VITE_PASSWORD_DEV_USER: string;
}
