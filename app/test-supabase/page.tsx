'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase/client';

export default function TestSupabase() {
  const [status, setStatus] = useState<'checking' | 'connected' | 'error'>('checking');
  const [errorMessage, setErrorMessage] = useState<string>('');

  useEffect(() => {
    async function testConnection() {
      try {
        const { data, error } = await supabase.from('_test').select('*').limit(1);
        
        if (error) {
          // If the table doesn't exist, that's okay - it means Supabase is connected
          if (error.code === 'PGRST116' || error.message.includes('does not exist')) {
            setStatus('connected');
            setErrorMessage('Supabase is connected! (Test table does not exist, which is expected)');
          } else {
            setStatus('error');
            setErrorMessage(error.message);
          }
        } else {
          setStatus('connected');
        }
      } catch (err) {
        setStatus('error');
        setErrorMessage(err instanceof Error ? err.message : 'Unknown error');
      }
    }

    testConnection();
  }, []);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm">
        <h1 className="text-4xl font-bold text-center mb-8">Supabase Connection Test</h1>
        
        <div className="mt-8 p-6 rounded-lg border">
          {status === 'checking' && (
            <p className="text-blue-600">Checking connection...</p>
          )}
          {status === 'connected' && (
            <div>
              <p className="text-green-600 font-semibold mb-2">✓ Connected to Supabase!</p>
              <p className="text-gray-600 text-sm">{errorMessage || 'Connection successful'}</p>
            </div>
          )}
          {status === 'error' && (
            <div>
              <p className="text-red-600 font-semibold mb-2">✗ Connection Error</p>
              <p className="text-gray-600 text-sm">{errorMessage}</p>
              <p className="text-gray-500 text-xs mt-4">
                Make sure you have set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in your .env.local file
              </p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

