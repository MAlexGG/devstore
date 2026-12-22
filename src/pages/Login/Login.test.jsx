import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Login from './Login';

const renderWithRouter = (component) =>
  render(<MemoryRouter>{component}</MemoryRouter>);

const EMAIL_ERROR_TEXT = /correo electrónico es obligatorio/;
const PASSWORD_ERROR_TEXT = /contraseña es obligatoria/;
const INVALID_EMAIL_TEXT = /correo electrónico válido/;
const SHORT_PASSWORD_TEXT = /al menos 8 caracteres/;

describe('Login - initial render', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders email and password fields', () => {
    renderWithRouter(<Login />);
    expect(screen.getByLabelText('Email address')).toBeInTheDocument();
    expect(screen.getByLabelText('Password')).toBeInTheDocument();
  });

  it('renders login button', () => {
    renderWithRouter(<Login />);
    expect(screen.getByRole('button', { name: 'Sign in' })).toBeInTheDocument();
  });

  it('email input has correct type and accessibility attributes', () => {
    renderWithRouter(<Login />);
    const email = screen.getByLabelText('Email address');
    expect(email).toHaveAttribute('type', 'email');
    expect(email).toHaveAttribute('required', '');
    expect(email).toHaveAttribute('autocomplete', 'email');
    expect(email).toHaveAttribute('inputmode', 'email');
  });

  it('password input has correct type and accessibility attributes', () => {
    renderWithRouter(<Login />);
    const password = screen.getByLabelText('Password');
    expect(password).toHaveAttribute('type', 'password');
    expect(password).toHaveAttribute('required', '');
    expect(password).toHaveAttribute('autocomplete', 'current-password');
  });

  it('feedback is hidden initially', () => {
    renderWithRouter(<Login />);
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });
});

describe('Login - field interaction', () => {
  it('accepts input in email and password fields', () => {
    renderWithRouter(<Login />);
    const email = screen.getByLabelText('Email address');
    const password = screen.getByLabelText('Password');
    fireEvent.change(email, { target: { value: 'clara@example.org' } });
    fireEvent.change(password, { target: { value: 'password123' } });
    expect(email.value).toBe('clara@example.org');
    expect(password.value).toBe('password123');
  });

  it('toggle changes password type to text and updates ARIA', () => {
    renderWithRouter(<Login />);
    const password = screen.getByLabelText('Password');
    const toggle = screen.getByRole('button', { name: 'Show password' });
    expect(password).toHaveAttribute('type', 'password');
    fireEvent.click(toggle);
    expect(password).toHaveAttribute('type', 'text');
    expect(screen.getByRole('button', { name: 'Hide password' })).toBeInTheDocument();
    expect(toggle).toHaveAttribute('aria-pressed', 'true');
  });

  it('toggle changes password type back to password', () => {
    renderWithRouter(<Login />);
    const toggle = screen.getByRole('button', { name: 'Show password' });
    fireEvent.click(toggle);
    fireEvent.click(toggle);
    expect(screen.getByRole('button', { name: 'Show password' })).toBeInTheDocument();
    expect(toggle).toHaveAttribute('aria-pressed', 'false');
  });
});

describe('Login - validation', () => {
  it('shows email error when submitted empty', () => {
    renderWithRouter(<Login />);
    fireEvent.click(screen.getByRole('button', { name: 'Sign in' }));
    expect(screen.getByText(EMAIL_ERROR_TEXT)).toBeInTheDocument();
  });

  it('shows password error when submitted empty', () => {
    renderWithRouter(<Login />);
    fireEvent.click(screen.getByRole('button', { name: 'Sign in' }));
    expect(screen.getByText(PASSWORD_ERROR_TEXT)).toBeInTheDocument();
  });

  it('shows both email and password errors when both are empty', () => {
    renderWithRouter(<Login />);
    fireEvent.click(screen.getByRole('button', { name: 'Sign in' }));
    expect(screen.getByText(EMAIL_ERROR_TEXT)).toBeInTheDocument();
    expect(screen.getByText(PASSWORD_ERROR_TEXT)).toBeInTheDocument();
  });

  it('shows invalid email error', () => {
    renderWithRouter(<Login />);
    const email = screen.getByLabelText('Email address');
    fireEvent.change(email, { target: { value: 'not-an-email' } });
    fireEvent.click(screen.getByRole('button', { name: 'Sign in' }));
    expect(screen.getByText(INVALID_EMAIL_TEXT)).toBeInTheDocument();
  });

  it('shows password too short error', () => {
    renderWithRouter(<Login />);
    const password = screen.getByLabelText('Password');
    fireEvent.change(password, { target: { value: 'short' } });
    fireEvent.click(screen.getByRole('button', { name: 'Sign in' }));
    expect(screen.getByText(SHORT_PASSWORD_TEXT)).toBeInTheDocument();
  });

  it('does not show feedback when validation fails', () => {
    renderWithRouter(<Login />);
    fireEvent.click(screen.getByRole('button', { name: 'Sign in' }));
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });

  it('shows feedback when valid form is submitted', () => {
    renderWithRouter(<Login />);
    fireEvent.change(screen.getByLabelText('Email address'), {
      target: { value: 'clara@example.org' },
    });
    fireEvent.change(screen.getByLabelText('Password'), {
      target: { value: 'password123' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Sign in' }));
    expect(screen.getByRole('status')).toHaveTextContent(/Welcome back/);
  });
});

describe('Login - navigation', () => {
  it('renders Back to catalog link', () => {
    renderWithRouter(<Login />);
    expect(screen.getByRole('link', { name: 'Back to catalog' })).toBeInTheDocument();
  });

  it('renders Create an account link', () => {
    renderWithRouter(<Login />);
    expect(screen.getByRole('link', { name: 'Create an account' })).toBeInTheDocument();
  });
});

describe('Login - accessibility', () => {
  it('labels are associated with their inputs via htmlFor/id', () => {
    renderWithRouter(<Login />);
    const emailInput = screen.getByLabelText('Email address');
    expect(emailInput.id).toBe('signin-email');
    const passwordInput = screen.getByLabelText('Password');
    expect(passwordInput.id).toBe('signin-password');
  });

  it('toggle has aria-label and aria-pressed', () => {
    renderWithRouter(<Login />);
    const toggle = screen.getByRole('button', { name: 'Show password' });
    expect(toggle).toHaveAttribute('aria-label', 'Show password');
    expect(toggle).toHaveAttribute('aria-pressed', 'false');
  });
});
