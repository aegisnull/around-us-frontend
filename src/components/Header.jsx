'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

function Header({ isLoggedIn, userEmail, handleLogout }) {
  const currentPath = usePathname();
  const linkTo = currentPath === '/signup' ? '/signin' : '/signup';
  const linkText = currentPath === '/signin' ? 'Sign up' : 'Log in';

  return (
    <>
      <header className="main__container header">
        <Link href="/">
          <img className="header__logo" src="/images/logo.svg" alt="Logo Around" />
        </Link>
        <nav className="header__nav">
          {isLoggedIn ? (
            <>
              <p className="header__auth">{userEmail}</p>
              <button
                type="button"
                className="header__auth header__auth_button"
                onClick={handleLogout}>
                Log out
              </button>
            </>
          ) : (
            <Link href={linkTo} className="header__auth">
              {linkText}
            </Link>
          )}
        </nav>
      </header>
      <div className="header__line"></div>
    </>
  );
}

export default Header;
