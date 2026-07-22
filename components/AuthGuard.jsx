'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getToken, getApiBase } from '@/lib/api';

/* Redirige vers /login si aucun jeton n'est configuré sur cet appareil. */
export default function AuthGuard({ children }) {
  const router = useRouter();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!getToken() || !getApiBase()) router.replace('/login');
    else setReady(true);
  }, []); // eslint-disable-line

  if (!ready) return null;
  return children;
}
