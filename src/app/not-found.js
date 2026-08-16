'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '../contexts/AppContext';

export default function NotFound() {
  const { isLoggedIn, isAuthChecked } = useApp();
  const router = useRouter();

  useEffect(() => {
    if (!isAuthChecked) {
      return;
    }
    router.replace(isLoggedIn ? '/' : '/signin');
  }, [isAuthChecked, isLoggedIn, router]);

  return null;
}
