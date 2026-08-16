import { useEffect, useState } from 'react';
import { Link, Navigate } from 'react-router';

function Register({ isLoggedIn, isAuthChecked, isSuccess, onSubmit }) {
  const [inputs, setInputs] = useState({});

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
  }, [isSuccess]);

  if (isAuthChecked && isLoggedIn) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="auth">
      <form className="auth__form" onSubmit={handleSubmit}>
        <h2 className="modal__title auth__title">Register</h2>
        <input
          className="modal__input auth__input"
          type="email"
          name="email"
          placeholder="Email"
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
          minLength="2"
          value={inputs.password || ''}
          onChange={handleInputChange}
          autoComplete="new-password"
          required
        />
        <button className="modal__form-submit auth__submit" type="submit">
          Sign up
        </button>
        <Link to="/signin" className="auth__link">
          Already a member? Log in here!
        </Link>
      </form>
    </div>
  );
}

export default Register;
