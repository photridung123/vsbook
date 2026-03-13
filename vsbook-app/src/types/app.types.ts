export type Theme = 'dark' | 'light';

export interface AppConfig {
  theme: Theme;
  version: string;
  maxFileSize: number;
  supportedFormats: string[];
}

export interface FileValidation {
  valid: boolean;
  error?: string;
}

export interface UploadProgress {
  fileName: string;
  progress: number;
  status: 'idle' | 'uploading' | 'processing' | 'complete' | 'error';
  error?: string;
}
