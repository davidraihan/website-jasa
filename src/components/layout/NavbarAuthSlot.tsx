import { connection } from 'next/server';
import { getCurrentAuth } from '@/lib/auth';
import { NavbarAuthActions } from '@/components/layout/NavbarAuthActions';

export async function NavbarAuthSlot() {
  await connection();
  const auth = await getCurrentAuth();
  return <NavbarAuthActions user={auth?.user ?? null} />;
}
