// Origin of the Django backend. Vercel doesn't proxy /api, so production builds call Render directly;
// in dev it stays empty and the Vite proxy forwards /api and /admin. VITE_API_URL overrides both.
// A trailing /api is dropped because every request path already starts with /api/ (avoids /api/api/...).
const configured = import.meta.env.VITE_API_URL ?? (import.meta.env.PROD ? 'https://ishwari-graphics.onrender.com' : '')
export const API_URL = configured.trim().replace(/\/+$/, '').replace(/\/api$/, '')
