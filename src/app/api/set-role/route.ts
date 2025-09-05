
import { NextResponse } from 'next/server';
import * as admin from 'firebase-admin';

// Initialize Firebase Admin SDK
const serviceAccountString = process.env.FIREBASE_ADMIN_CONFIG;

if (!serviceAccountString) {
  throw new Error('Firebase Admin SDK credentials are not set in environment variables.');
}

const serviceAccount = JSON.parse(serviceAccountString);

if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
  });
}


export async function POST(request: Request) {
  try {
    const { uid, role } = await request.json();

    if (!uid || !role) {
      return NextResponse.json({ error: 'Missing uid or role' }, { status: 400 });
    }

    if (!['candidate', 'employer', 'admin'].includes(role)) {
       return NextResponse.json({ error: 'Invalid role specified' }, { status: 400 });
    }

    await admin.auth().setCustomUserClaims(uid, { role });

    return NextResponse.json({ message: `Success! User ${uid} has been given the role of ${role}.` });
  } catch (error: any) {
    console.error('Error setting custom claims:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
