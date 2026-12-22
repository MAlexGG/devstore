import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../../components/shared/Layout/Layout';
import styles from './Login.module.css';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 8;

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [feedbackVisible, setFeedbackVisible] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({ email: '', password: '' });

  const validate = () => {
    const next = { email: '', password: '' };
    let valid = true;

    if (!email) {
      next.email = 'El correo electrónico es obligatorio.';
      valid = false;
    } else if (!EMAIL_REGEX.test(email)) {
      next.email = 'Ingrese un correo electrónico válido.';
      valid = false;
    }

    if (!password) {
      next.password = 'La contraseña es obligatoria.';
      valid = false;
    } else if (password.length < MIN_PASSWORD_LENGTH) {
      next.password = `La contraseña debe tener al menos ${MIN_PASSWORD_LENGTH} caracteres.`;
      valid = false;
    }

    setErrors(next);
    return valid;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    if (!validate()) {
      return;
    }
    // Simulación de autenticación en frontend (sin backend, fuera de alcance del issue)
    setFeedback('Welcome back to Moss & Oak. Redirecting to your curated item...');
    setFeedbackVisible(true);
  };

  const handleTogglePassword = () => {
    setShowPassword((prev) => !prev);
  };

  const hasErrors = submitted && (errors.email !== '' || errors.password !== '');

  return (
    <Layout variant="login" showFooter={false}>
      <section className={styles.cardSection} aria-labelledby="signin-heading">
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <h1 id="signin-heading" className={styles.heading}>
              Sign in
            </h1>
            <p id="item-context" className={styles.context}>
              Sign in to reserve or purchase second-hand pieces from Moss &amp; Oak.
            </p>
          </div>

          <form
            id="signin-form"
            className={styles.form}
            onSubmit={handleSubmit}
            noValidate
          >
            <div className={styles.fieldGroup}>
              <label htmlFor="signin-email" className={styles.label}>
                Email address
              </label>
              <div className={styles.inputWrapper}>
                <span className={styles.inputIcon} aria-hidden="true">
                  mail
                </span>
                <input
                  id="signin-email"
                  type="email"
                  required
                  autoComplete="email"
                  inputMode="email"
                  placeholder="clara@example.org"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={
                    hasErrors && errors.email
                      ? `${styles.input} ${styles.inputError}`
                      : styles.input
                  }
                  aria-invalid={hasErrors && errors.email ? 'true' : 'false'}
                  aria-describedby={
                    hasErrors && errors.email ? 'signin-email-error' : undefined
                  }
                />
              </div>
              {hasErrors && errors.email && (
                <p
                  id="signin-email-error"
                  className={styles.errorMessage}
                  role="alert"
                >
                  {errors.email}
                </p>
              )}
            </div>

            <div className={styles.fieldGroup}>
              <div className={styles.passwordLabelRow}>
                <label htmlFor="signin-password" className={styles.label}>
                  Password
                </label>
                <a href="#forgot-password" className={styles.forgotLink}>
                  Forgot password?
                </a>
              </div>
              <div className={styles.inputWrapper}>
                <span className={styles.inputIcon} aria-hidden="true">
                  lock
                </span>
                <input
                  id="signin-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={
                    hasErrors && errors.password
                      ? `${styles.input} ${styles.inputPassword} ${styles.inputError}`
                      : `${styles.input} ${styles.inputPassword}`
                  }
                  aria-invalid={hasErrors && errors.password ? 'true' : 'false'}
                  aria-describedby={
                    hasErrors && errors.password
                      ? 'signin-password-error'
                      : undefined
                  }
                />
                <button
                  type="button"
                  id="toggle-password-btn"
                  onClick={handleTogglePassword}
                  className={styles.toggleButton}
                  aria-label={
                    showPassword ? 'Hide password' : 'Show password'
                  }
                  aria-pressed={showPassword}
                >
                  <span
                    id="toggle-password-icon"
                    className="material-symbols-outlined"
                    aria-hidden="true"
                  >
                    {showPassword ? 'visibility_off' : 'visibility'}
                  </span>
                </button>
              </div>
              {hasErrors && errors.password && (
                <p
                  id="signin-password-error"
                  className={styles.errorMessage}
                  role="alert"
                >
                  {errors.password}
                </p>
              )}
            </div>

            {feedbackVisible && (
              <p
                id="signin-feedback"
                className={styles.feedback}
                role="status"
                aria-live="polite"
              >
                {feedback}
              </p>
            )}

            <button
              type="submit"
              className={styles.submitButton}
            >
              Sign in
            </button>
          </form>

          <div className={styles.cardFooter}>
            <p className={styles.footerText}>
              Don't have an account?{' '}
              <Link to="/register" className={styles.registerLink}>
                Create an account
              </Link>
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
