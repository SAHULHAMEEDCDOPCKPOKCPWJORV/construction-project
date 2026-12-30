import { api } from '@/server/api';
import { currentUser, rights } from '@/server/auth';
import { store } from '@/server/store';
import { APP } from '@/lib/config';
export const GET = api(async () => { const u = await currentUser(); const setup = !store().demo && !u && !(await store().one<{ password_hash: string }>('plt_users', 'plan'))?.password_hash; return { setup, user: u, rights: u ? await rights(u) : null, demo: store().demo, company: APP.company, version: APP.version, mapStyle: u ? process.env.MAP_STYLE_URL || null : null }; });
