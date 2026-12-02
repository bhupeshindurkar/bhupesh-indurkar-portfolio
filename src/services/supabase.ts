import { createClient } from '@supabase/supabase-js';
import { initializeApp, getApps } from 'firebase/app';
import { getFirestore, collection, addDoc, serverTimestamp } from 'firebase/firestore';

// Supabase Client (requires VITE_SUPABASE_URL & VITE_SUPABASE_ANON_KEY env vars)
const SUPABASE_URL = (import.meta as any).env?.VITE_SUPABASE_URL || '';
const SUPABASE_ANON_KEY = (import.meta as any).env?.VITE_SUPABASE_ANON_KEY || '';

export const supabase = SUPABASE_URL && SUPABASE_ANON_KEY
  ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  : null;

// Verified Firebase Web Client Config for Bhupesh Portfolio
const firebaseConfig = {
  apiKey: "AIzaSyBGgvF4rlFDIaccKZLYcTEst7r6J6dsbM0",
  authDomain: "bhupesh-portfolio-cace7.firebaseapp.com",
  projectId: "bhupesh-portfolio-cace7",
  storageBucket: "bhupesh-portfolio-cace7.firebasestorage.app",
  messagingSenderId: "634384916633",
  appId: "1:634384916633:web:80e4064ef823cc45271808"
};

let firestoreDb: ReturnType<typeof getFirestore> | null = null;
try {
  const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
  firestoreDb = getFirestore(app);
} catch (err) {
  console.warn('[Firebase] Initialization skipped:', err);
}

export interface ContactSubmission {
  name: string;
  email: string;
  subject: string;
  message: string;
  honeypot?: string;
}

const RATE_LIMIT_KEY = 'bhupesh_contact_last_sent';
const COOLDOWN_MS = 30_000;

/**
 * Multi-channel message submission with spam protection:
 * 1. Client-side honeypot + 30s rate limit guard
 * 2. Supabase `messages` table (when configured)
 * 3. Firebase Firestore `contact_messages` collection
 * 4. FormSubmit AJAX notification directly to bhupeshindurkar6@gmail.com
 */
export async function submitContactMessage(
  data: ContactSubmission
): Promise<{ success: boolean; message: string; channels: string[] }> {
  // Spam Guard 1: Hidden Honeypot field check
  if (data.honeypot && data.honeypot.trim().length > 0) {
    return {
      success: true,
      message: 'Message processed.',
      channels: []
    };
  }

  // Spam Guard 2: 30s rate limiter per browser session
  const lastSentRaw = sessionStorage.getItem(RATE_LIMIT_KEY);
  if (lastSentRaw) {
    const elapsed = Date.now() - Number(lastSentRaw);
    if (elapsed < COOLDOWN_MS) {
      const waitSecs = Math.ceil((COOLDOWN_MS - elapsed) / 1000);
      return {
        success: false,
        message: `Please wait ${waitSecs} seconds before sending another message.`,
        channels: []
      };
    }
  }

  const channels: string[] = [];

  // 1. Supabase sync (when configured via env)
  if (supabase) {
    try {
      const { error } = await supabase.from('messages').insert([
        {
          name: data.name.trim(),
          email: data.email.trim(),
          subject: data.subject.trim() || 'Portfolio Inquiry',
          message: data.message.trim(),
          created_at: new Date().toISOString()
        }
      ]);
      if (!error) channels.push('Supabase');
    } catch (err) {
      console.warn('[Supabase] Fallback engaged:', err);
    }
  }

  // 2. Firebase Firestore persistence
  if (firestoreDb) {
    try {
      await addDoc(collection(firestoreDb, 'contact_messages'), {
        name: data.name.trim(),
        email: data.email.trim(),
        subject: data.subject.trim() || 'Portfolio Inquiry',
        message: data.message.trim(),
        createdAt: serverTimestamp(),
        source: 'portfolio_react_v3'
      });
      channels.push('Firebase');
    } catch (fbErr) {
      console.warn('[Firebase] Firestore notice (rule/offline):', fbErr);
    }
  }

  // 3. FormSubmit email relay
  try {
    const res = await fetch('https://formsubmit.co/ajax/bhupeshindurkar6@gmail.com', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        Name: data.name.trim(),
        Email: data.email.trim(),
        Subject: data.subject.trim() || 'Portfolio Inbound Message',
        Message: data.message.trim(),
        _subject: `New Portfolio Inquiry from ${data.name.trim()}`
      })
    });
    if (res.ok) {
      channels.push('Email');
    }
  } catch (emailErr) {
    console.warn('[FormSubmit] Relay notice:', emailErr);
  }

  if (channels.length > 0) {
    sessionStorage.setItem(RATE_LIMIT_KEY, String(Date.now()));
    return {
      success: true,
      message: `Thank you! Your message was delivered securely (${channels.join(' + ')}). Bhupesh will reply soon.`,
      channels
    };
  }

  return {
    success: false,
    message: 'Could not reach the messaging service right now. Please email bhupeshindurkar6@gmail.com directly.',
    channels: []
  };
}
