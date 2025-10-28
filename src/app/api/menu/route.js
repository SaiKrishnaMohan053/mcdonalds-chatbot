import { NextResponse } from 'next/server';
import menuItems from '../../../data/menuItems';

export async function GET() {
  const withIds = menuItems.map((item, idx) => ({
    id: idx + 1,
    ...item
  }));

  return NextResponse.json(withIds);
}