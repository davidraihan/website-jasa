import { NextResponse } from 'next/server';
import { deleteCurrentSession } from '@/lib/auth';
import { rejectCrossOrigin } from '@/lib/security';

export async function POST(request: Request) {
  const originRejection = rejectCrossOrigin(request, '/api/auth/logout');
  if (originRejection) return originRejection;

  await deleteCurrentSession();
  return NextResponse.json({ ok: true });
}
