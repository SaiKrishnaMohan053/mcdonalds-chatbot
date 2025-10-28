import { NextResponse } from 'next/server';

export async function POST(req) {
  try {
    const { cart, paypalOrderId } = await req.json();
    console.log(cart, paypalOrderId);
    
    const orderId =
      'ORD-' +
      Math.random().toString(36).substring(2, 10).toUpperCase();

    return NextResponse.json({ orderId }, { status: 200 });
  } catch (err) {
    console.error('orders API error:', err);
    return NextResponse.json(
      { error: 'Could not create order' },
      { status: 500 }
    );
  }
}