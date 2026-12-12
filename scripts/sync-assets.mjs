// Copies the single source of media (assets/media) into the website's public folder.
import { cpSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('..', import.meta.url));
mkdirSync(root + 'apps/web/public/media', { recursive: true });
cpSync(root + 'assets/media', root + 'apps/web/public/media', { recursive: true });
console.log('assets synced to apps/web/public/media');
