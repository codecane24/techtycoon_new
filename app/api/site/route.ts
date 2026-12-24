import { NextResponse } from 'next/server';
// Replace this local data source with your database query when you are ready.
import { siteData } from '@/data/site.js';
export async function GET() { return NextResponse.json(siteData, { headers: { 'Cache-Control': 's-maxage=60, stale-while-revalidate=300' } }); }
