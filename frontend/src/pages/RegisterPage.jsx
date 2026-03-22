import { useState } from 'react';
import { createPerson } from '../api.js';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ERROR_MESSAGES = {
  EMAIL_ALREADY_EXISTS: 'This email is already registered.',
  INVALID_EMAIL_FORMAT: 'Please enter a valid email address.',
  FULL_NAME_REQUIRED: 'Full name is required.',
  EMAIL_REQUIRED: 'Email is required.',
  SERVER_ERROR: 'An unexpected error occurred. Please try again.',
};

function RegisterPage() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  function validate() {
    const errs = {};
    if (!fullName.trim()) errs.fullName = 'Full name is required.';
    if (!email.trim()) {
      errs.email = 'Email is required.';
    } else if (!EMAIL_REGEX.test(email)) {
      errs.email = 'Please enter a valid email address.';
    }
    return errs;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage(null);

    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setSubmitting(true);
    try {
      await createPerson({ full_name: fullName.trim(), email: email.trim() });
      setMessage({ type: 'success', text: 'Person registered successfully!' });
      setFullName('');
      setEmail('');
      setErrors({});
    } catch (err) {
      const errorKey = err?.error || 'SERVER_ERROR';
      setMessage({
        type: 'error',
        text: ERROR_MESSAGES[errorKey] || ERROR_MESSAGES.SERVER_ERROR,
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div>
      <h1>Register New Person</h1>
      <div className="card">
        {message && (
          <div className={`message ${message.type}`}>{message.text}</div>
        )}
        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="fullName">Full Name *</label>
            <input
              id="fullName"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Enter full name"
            />
            {errors.fullName && <div className="error-text">{errors.fullName}</div>}
          </div>
          <div className="form-group">
            <label htmlFor="email">Email *</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter email address"
            />
            {errors.email && <div className="error-text">{errors.email}</div>}
          </div>
          <button type="submit" className="btn-primary" disabled={submitting}>
            {submitting ? 'Registering...' : 'Register'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default RegisterPage;
