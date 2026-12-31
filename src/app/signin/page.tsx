'use client';
import { useEffect, useState, type CSSProperties, type InputHTMLAttributes, type KeyboardEvent, type ReactNode } from 'react';
import { CircleAlert, Eye, EyeOff, LoaderCircle } from 'lucide-react';
import { APP } from '@/lib/config';
import { call } from '@/lib/client';
import AuthScene from '@/components/AuthScene';

const SITE = { background: '#14213d', '--ground': '#1f3157', '--line': '#3a5386' } as CSSProperties;
const ROLES = [['admin', 'Admin'], ['plan', 'Planning'], ['site', 'Site user']] as const;

function Brand() {
  // eslint-disable-next-line @next/next/no-img-element
  return <div className="flex items-center gap-3 text-white text-[19px]" style={{ fontWeight: 700, fontStretch: '112%' }}><img src="/brand/symbol.svg" width="38" height="38" alt="" />{APP.name}</div>;
}
function Input({ label, ...p }: { label: string } & InputHTMLAttributes<HTMLInputElement>) {
  return <label className="block"><span className="block text-[14px] font-medium mb-2">{label}</span><input {...p} className="in !h-12 !text-[16px] !px-4" /></label>;
}
function Secret({ label, ...p }: { label: string } & InputHTMLAttributes<HTMLInputElement>) {
  const [show, setShow] = useState(false), [caps, setCaps] = useState(false), look = (e: KeyboardEvent) => setCaps(e.getModifierState?.('CapsLock') ?? false), Icon = show ? EyeOff : Eye;
  return <div className="relative"><Input label={label} {...p} type={show ? 'text' : 'password'} style={{ paddingRight: 52 }} onKeyDown={look} onKeyUp={look} onBlur={() => setCaps(false)} />
    <button type="button" className="btn-i absolute right-1.5 top-[35px]" aria-pressed={show} aria-label={show ? 'Hide what you typed' : 'Show what you typed'} onClick={() => setShow(!show)}><Icon size={18} /></button>
    {caps && <p className="mt-1.5 text-[13px]" style={{ color: 'var(--warn)' }}>Caps Lock is on.</p>}</div>;
}
function Problem({ children }: { children: ReactNode }) {
  return <p role="alert" className="flex gap-2.5 items-start rounded-[10px] px-3.5 py-3" style={{ background: 'color-mix(in srgb, var(--bad) 14%, transparent)', color: 'var(--bad)' }}><CircleAlert size={18} className="shrink-0 mt-px" />{children}</p>;
}
function Go({ busy, idle, wait }: { busy: boolean; idle: string; wait: string }) {
  return <button className="btn btn-p !h-12 !text-[16px] mt-1" disabled={busy}>{busy && <LoaderCircle size={18} className="animate-spin" />}{busy ? wait : idle}</button>;
}

export default function SignIn() {
  const [demo, setDemo] = useState<boolean | null>(null), [setup, setSetup] = useState<string | null>(null), [n, setN] = useState({ code: '', password: '', again: '' }), [err, setErr] = useState(''), [busy, setBusy] = useState(false), [f, setF] = useState({ email: '', password: '' });
  useEffect(() => { if (new URLSearchParams(location.search).get('ended')) setErr('Your session has ended. Please sign in again.'); call('/api/auth/me').then(m => { if (m.user) location.replace('/projects'); setDemo(m.demo); setSetup(m.setup ? m.setupFrom : null); }).catch(e => setErr(e.message)); }, []);
  const go = async (u: string, d: unknown) => { setBusy(true); setErr(''); try { await call(u, 'POST', d); location.assign('/projects'); } catch (e) { setErr((e as Error).message); setBusy(false); } };
  // Each finished field adds floors to the picture; signing in tops the towers out.
  const steps = setup ? [n.code, n.password.length >= 10, n.again && n.again === n.password] : [/^\S+@\S+\.\S+$/.test(f.email), f.password], level = busy ? 1 : 0.3 + (0.5 * steps.filter(Boolean).length) / steps.length;
  return <main className="min-h-dvh grid grid-rows-[auto_1fr] lg:grid-rows-1 lg:grid-cols-[minmax(0,1fr)_minmax(460px,38%)]">
    <section className="relative overflow-hidden text-white h-[212px] lg:h-dvh lg:sticky lg:top-0 lg:flex lg:flex-col" style={SITE}>
      <svg className="absolute inset-0 w-full h-full" aria-hidden style={{ maskImage: 'linear-gradient(to top,#000 10%,transparent 78%)' }}><defs><pattern id="site-grid" width="69.28" height="40" patternUnits="userSpaceOnUse"><path d="M0 0 69.28 40M0 40 69.28 0" stroke="#4a68a3" strokeOpacity=".32" fill="none" /></pattern></defs><rect width="100%" height="100%" fill="url(#site-grid)" /></svg>
      <div className="relative p-5 pb-0 lg:p-12 lg:pb-0 xl:p-14 xl:pb-0"><Brand /><p className="mt-5 lg:mt-12 max-w-[9.6em] text-[21px] leading-[1.1] lg:text-[clamp(38px,3.9vw,68px)] lg:leading-[1.05]" style={{ fontWeight: 680, fontStretch: '116%', letterSpacing: '-.028em' }}>{APP.tagline}</p></div>
      <AuthScene level={level} className="absolute right-1 top-3 h-[196px] w-[45%] lg:static lg:flex-1 lg:min-h-0 lg:h-auto lg:w-full lg:px-10 lg:pt-3 lg:pb-8" />
    </section>
    <section className="bg-panel grid content-start lg:content-center px-6 py-9 sm:px-12"><div className="w-full max-w-[400px] mx-auto grid gap-6">
      {setup ? <>
        <header><h1 className="pg-title !text-[32px] !leading-10">First-time setup</h1><p className="text-mute text-[15px] mt-2">Set the Planning password. Planning then sets the other two in User Management. This screen appears only once.</p>{setup === 'table' && <p className="text-mute text-[15px] mt-2">The setup code is in your Supabase project: Table Editor, table plt_settings, row setup_code. Type it without the quote marks.</p>}</header>
        {err && <Problem>{err}</Problem>}
        <form className="grid gap-5" onSubmit={e => { e.preventDefault(); if (n.password !== n.again) return setErr('The two passwords are not the same.'); void go('/api/auth/setup', n); }}>
          {([['code', setup === 'env' ? 'Setup code (your CRON_SECRET)' : 'Setup code'], ['password', 'Planning password, at least 10 characters'], ['again', 'Planning password again']] as const).map(([k, l]) => <Secret key={k} label={l} autoComplete={k === 'code' ? 'off' : 'new-password'} required minLength={k === 'code' ? 1 : 10} value={n[k]} onChange={e => setN({ ...n, [k]: e.target.value })} />)}
          <Go busy={busy} idle={`Save and open ${APP.name}`} wait="Saving" /></form>
      </> : <>
        <header><h1 className="pg-title !text-[32px] !leading-10">Sign in</h1><p className="text-mute text-[15px] mt-1.5">Open your projects, schedules and site reports.</p></header>
        {err && <Problem>{err}</Problem>}
        <form className="grid gap-5" onSubmit={e => { e.preventDefault(); void go('/api/auth/login', f); }}>
          <Input label="Email" type="email" autoComplete="username" required value={f.email} onChange={e => setF({ ...f, email: e.target.value })} />
          <Secret label="Password" autoComplete="current-password" required value={f.password} onChange={e => setF({ ...f, password: e.target.value })} />
          <Go busy={busy} idle="Sign in" wait="Signing in" /></form>
        <p className="text-mute">Forgot your password? Ask Planning to set a new one in User Management.</p>
        {demo && <div className="border-t border-line pt-5 grid gap-3"><p className="text-mute">Demo mode: open any account without a password.</p><div className="grid grid-cols-3 gap-2">{ROLES.map(([r, l]) => <button key={r} className="btn !px-2" disabled={busy} onClick={() => go('/api/auth/demo', { role: r })}>{l}</button>)}</div></div>}
      </>}
    </div></section></main>;
}
