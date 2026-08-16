'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

function Login({ isLoggedIn, isAuthChecked, onSubmit }) {
  const [inputs, setInputs] = useState({});
  const router = useRouter();

  function handleSubmit(e) {
    e.preventDefault();
    onSubmit({
      email: inputs.email,
      password: inputs.password,
    });
  }

  function handleInputChange(evt) {
    setInputs({
      ...inputs,
      [evt.target.name]: evt.target.value,
    });
  }

  useEffect(() => {
    setInputs({});
  }, [isLoggedIn]);

  useEffect(() => {
    if (isAuthChecked && isLoggedIn) {
      router.replace('/');
    }
  }, [isAuthChecked, isLoggedIn, router]);

  if (isAuthChecked && isLoggedIn) {
    return null;
  }

  return (
    <div className="auth">
      <form className="auth__form" onSubmit={handleSubmit}>
        <h2 className="modal__title auth__title">Login</h2>
        <input
          className="modal__input auth__input"
          type="email"
          name="email"
          placeholder="Email"
          minLength="2"
          value={inputs.email || ''}
          onChange={handleInputChange}
          autoComplete="email"
          required
        />
        <input
          className="modal__input auth__input"
          type="password"
          name="password"
          placeholder="Password"
          value={inputs.password || ''}
          onChange={handleInputChange}
          autoComplete="current-password"
          required
        />
        <button className="modal__form-submit auth__submit" type="submit">
          Log in
        </button>
        <Link href="/signup" className="auth__link">
          Not a member yet? Sign up here!
        </Link>
      </form>
    </div>
  );
}

export default Login;
