'use client';

import Login from '../../components/Login';
import { useApp } from '../../contexts/AppContext';

export default function SignInPage() {
  const { isLoggedIn, isAuthChecked, handleLogin } = useApp();

  return <Login isLoggedIn={isLoggedIn} isAuthChecked={isAuthChecked} onSubmit={handleLogin} />;
}
