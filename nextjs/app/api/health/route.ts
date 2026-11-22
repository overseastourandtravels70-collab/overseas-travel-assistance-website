import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    status: 'online',
    framework: 'Next.js App Router',
    timestamp: new Date().toISOString(),
    service: 'Overseas Travel Assistance Nepal',
    registrationNumber: '10ICYPM6628G1Z4',
    officialEmail: 'overseastourandtravels70@gmail.com',
    hotlineIndia: '+91 9157655752',
    hotlineNepal: '+977 9812117278',
  });
}
