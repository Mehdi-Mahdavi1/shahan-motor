import { redirect } from 'next/navigation';
import LoginForm from '@/components/admin/LoginForm';
import { isAdmin } from '@/lib/auth';

export const dynamic = 'force-dynamic';
export default async function Login() {
  if (await isAdmin()) redirect('/admin');
  return <main className="grid min-h-screen place-items-center p-4"><LoginForm /></main>;
}
