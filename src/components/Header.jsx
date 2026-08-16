import { Link, useLocation } from 'react-router';
import logo from '../images/logo.svg';

function Header({ isLoggedIn, userEmail, handleLogout }) {
  const currentPath = useLocation().pathname;
  const linkTo = currentPath === '/signup' ? '/signin' : '/signup';
  const linkText = currentPath === '/signin' ? 'Sign up' : 'Log in';

  return (
    <>
      <header className="main__container header">
        <Link to="/">
          <img className="header__logo" src={logo} alt="Logo Around" />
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
            <Link to={linkTo} className="header__auth">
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
