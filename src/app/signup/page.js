'use client';

import Register from '../../components/Register';
import { useApp } from '../../contexts/AppContext';

export default function SignUpPage() {
  const { isLoggedIn, isAuthChecked, isSuccess, handleSignup } = useApp();

  return (
    <Register
      isLoggedIn={isLoggedIn}
      isAuthChecked={isAuthChecked}
      isSuccess={isSuccess}
      onSubmit={handleSignup}
    />
  );
}
