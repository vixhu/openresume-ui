import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle } from 'lucide-react';
import api from '../api';
import { getApiErrorMessage } from "../utils/apiError";

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [step, setStep] = useState('email'); // email, otp, success
  const [otpCode, setOtpCode] = useState('');
  const [resetToken, setResetToken] = useState('');
  const [tempToken, setTempToken] = useState('');

  const handleSubmitEmail = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    try {
      const response = await api.post('/auth/forgot-password', { email });
      if (response.data?.token) {
        setTempToken(response.data.token);
        setStep('otp');
      }
    } catch (err) {
      setError(getApiErrorMessage(err, "Failed to send reset email"));
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOTP = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    try {
      const response = await api.post('/auth/reset/verify-otp', { 
        token: tempToken, 
        otp: otpCode 
      });
      if (response.data?.resetToken) {
        setResetToken(response.data.resetToken);
        setStep('success');
      }
    } catch (err) {
      setError(getApiErrorMessage(err, "Invalid verification code"));
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOTP = async () => {
    setIsLoading(true);
    setError('');
    try {
      const response = await api.post('/auth/reset/resend-email-otp', { email });
      if (response.data?.token) {
        setTempToken(response.data.token);
      }
      setError('');
    } catch (err) {
      setError(getApiErrorMessage(err, "Failed to resend code"));
    } finally {
      setIsLoading(false);
    }
  };

  if (step === 'success') {
    return (
      <div className="flex-center" style={{ minHeight: '100vh', padding: '2rem', background: 'var(--bg-secondary)' }}>
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }}
          className="glass-panel" 
          style={{ width: '100%', maxWidth: '380px', padding: '3rem 2rem', textAlign: 'center' }}
        >
          <CheckCircle size={48} style={{ color: '#10b981', margin: '0 auto 1rem' }} />
          <h2 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '0.5rem' }}>Verification complete</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', fontSize: '0.875rem' }}>
            You can now reset your password
          </p>
          <Link 
            to={`/reset-password?token=${resetToken}`}
            className="btn-primary" 
            style={{ width: '100%', display: 'inline-flex', textDecoration: 'none' }}
          >
            Continue
          </Link>
        </motion.div>
      </div>
    );
  }

  if (step === 'otp') {
    return (
      <div className="flex-center" style={{ minHeight: '100vh', padding: '2rem', background: 'var(--bg-secondary)' }}>
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }}
          className="glass-panel" 
          style={{ width: '100%', maxWidth: '380px', padding: '2.5rem 2rem' }}
        >
          <h1 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', fontWeight: 600 }}>Enter verification code</h1>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '0.875rem' }}>
            We sent a code to <strong>{email}</strong>
          </p>

          <form onSubmit={handleVerifyOTP} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label className="input-label" htmlFor="otpCode">Verification code</label>
              <input
                id="otpCode"
                type="text"
                value={otpCode}
                onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                className="input-field"
                style={{ textAlign: 'center', fontSize: '1.25rem', letterSpacing: '0.25rem' }}
                placeholder="000000"
                maxLength={6}
                required
              />
              {error ? (
                <div style={{ marginTop: "0.5rem", fontSize: "0.8rem", color: "#9b1c1c" }}>
                  {error}
                </div>
              ) : null}
            </div>

            <button 
              type="submit" 
              className="btn-primary" 
              style={{ width: '100%' }} 
              disabled={isLoading || otpCode.length !== 6}
            >
              {isLoading ? 'Verifying...' : 'Verify'}
            </button>
          </form>

          <div className="text-center" style={{ marginTop: '1rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
            Didn't receive it?{' '}
            <button 
              onClick={handleResendOTP}
              disabled={isLoading}
              style={{ 
                background: 'none', 
                border: 'none', 
                color: 'var(--accent-primary)', 
                cursor: 'pointer', 
                fontFamily: 'var(--font-family)', 
                fontSize: '0.875rem',
                fontWeight: 500
              }}
            >
              Resend
            </button>
          </div>

          <div className="text-center" style={{ marginTop: '0.75rem' }}>
            <button 
              onClick={() => setStep('email')}
              style={{ 
                background: 'none', 
                border: 'none', 
                color: 'var(--text-secondary)', 
                cursor: 'pointer', 
                fontFamily: 'var(--font-family)', 
                fontSize: '0.875rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.25rem',
                margin: '0 auto'
              }}
            >
              <ArrowLeft size={14} />
              Back
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="flex-center" style={{ minHeight: '100vh', padding: '2rem', background: 'var(--bg-secondary)' }}>
      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }}
        className="glass-panel" 
        style={{ width: '100%', maxWidth: '380px', padding: '2.5rem 2rem' }}
      >
        <h1 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', fontWeight: 600 }}>Reset password</h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '0.875rem' }}>
          Enter your email to receive a verification code
        </p>

        <form onSubmit={handleSubmitEmail} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <label className="input-label" htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input-field"
              placeholder="steve@apple.com"
              required
            />
            {error ? (
              <div style={{ marginTop: "0.5rem", fontSize: "0.8rem", color: "#9b1c1c" }}>
                {error}
              </div>
            ) : null}
          </div>

          <button 
            type="submit" 
            className="btn-primary" 
            style={{ width: '100%', marginTop: '0.5rem' }} 
            disabled={isLoading}
          >
            {isLoading ? 'Sending...' : 'Send code'}
          </button>
        </form>

        <div className="text-center" style={{ marginTop: '1.5rem' }}>
          <Link to="/login" style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.25rem' }}>
            <ArrowLeft size={14} />
            Back to login
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
