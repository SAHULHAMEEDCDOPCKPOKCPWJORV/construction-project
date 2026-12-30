import { api } from '@/server/api';
import { currentUser, rights } from '@/server/auth';
import { store } from '@/server/store';
import { APP } from '@/lib/config';
export const GET = api(async () => { const u = await currentUser(); return { user: u, rights: u ? await rights(u) : null, demo: store().demo, company: APP.company, version: APP.version, mapStyle: u ? process.env.MAP_STYLE_URL || null : null }; });
