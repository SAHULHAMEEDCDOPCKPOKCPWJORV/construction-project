import { redirect } from 'next/navigation';
import SignIn from '@/components/SignIn';
import { openAccess } from '@/server/auth';
export const dynamic = 'force-dynamic';
/** With OPEN_ACCESS on there is nothing to sign in to. */
export default function Page() { if (openAccess()) redirect('/projects'); return <SignIn />; }
