// This route is no longer used — backgrounds are now drawn via Canvas on the frontend.
// Keeping the file to avoid 404s from any cached requests.
import { NextResponse } from 'next/server'
export async function POST() {
  return NextResponse.json({ error: 'Deprecated. Use /api/remove-bg instead.' }, { status: 410 })
}
