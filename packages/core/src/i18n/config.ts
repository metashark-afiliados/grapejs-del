// packages/core/src/i18n/config.ts
/**
 * @file config.ts
 * @description Configuración del módulo de internacionalización.
 *              v1.0.1 (Deployment Fix): Se añade la extensión .js a la
 *              importación del locale para garantizar la resolución
 *              explícita en entornos de build.
 * @version 1.0.1
 * @author RaZ podesta - MetaShark Tech
 */
import en from './locale/en.js'; // <-- CORRECCIÓN APLICADA

export interface I18nConfig {
  // ... resto del archivo sin cambios
  locale?: string;
  localeFallback?: string;
  detectLocale?: boolean;
  debug?: boolean;
  messages?: Record<string, any>;
  messagesAdd?: Record<string, any>;
}

const config: () => I18nConfig = () => ({
  locale: 'en',
  localeFallback: 'en',
  detectLocale: true,
  debug: false,
  messages: { en },
  messagesAdd: undefined,
});

export default config;
// packages/core/src/i18n/config.ts
