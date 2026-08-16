'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '../contexts/AppContext';

function ProtectedRoute({ children }) {
  const { isLoggedIn, isAuthChecked } = useApp();
  const router = useRouter();

  useEffect(() => {
    if (isAuthChecked && !isLoggedIn) {
      router.replace('/signin');
    }
  }, [isAuthChecked, isLoggedIn, router]);

  if (!isAuthChecked || !isLoggedIn) {
    return null;
  }

  return children;
}

export default ProtectedRoute;
