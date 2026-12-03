import { NextResponse } from 'next/server';
import { deleteAdminSession } from '@/lib/admin-auth';
import { rejectCrossOrigin } from '@/lib/security';

export async function POST(request: Request) {
  const originRejection = rejectCrossOrigin(request, '/api/admin/auth/logout');
  if (originRejection) return originRejection;

  await deleteAdminSession();
  return NextResponse.json({ ok: true });
}
