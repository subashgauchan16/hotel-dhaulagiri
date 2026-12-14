// Copies the single source of media (assets/media) into the website's public folder,
// and the pictures only (no film or sound) into the dashboard's, for its media library.
import { cpSync, mkdirSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('..', import.meta.url));
mkdirSync(root + 'apps/web/public/media', { recursive: true });
cpSync(root + 'assets/media', root + 'apps/web/public/media', { recursive: true });
mkdirSync(root + 'apps/dashboard/public/media', { recursive: true });
for (const f of readdirSync(root + 'assets/media')) if (/\.(jpe?g|webp|png)$/i.test(f)) cpSync(root + 'assets/media/' + f, root + 'apps/dashboard/public/media/' + f);
mkdirSync(root + 'apps/dashboard/public/media/food', { recursive: true });
for (const f of readdirSync(root + 'assets/media/food')) if (/-200\.webp$/i.test(f)) cpSync(root + 'assets/media/food/' + f, root + 'apps/dashboard/public/media/food/' + f);
console.log('assets synced to apps/web/public/media and apps/dashboard/public/media');
