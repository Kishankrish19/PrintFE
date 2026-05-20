import { useState, type FormEvent } from 'react';
import { sendOtp, verifyOtp } from '../../api/auth';
import { useSeo } from '../../hooks/useSeo';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';

export default function AuthPage() {
  const [mobile, setMobile] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState<'request' | 'verify'>('request');
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useSeo({
    title: 'Auth | Printing3D Studio',
    description: 'Login or sign up with secure OTP authentication for your Printing3D account.',
    url: window.location.href,
  });

  async function requestOtp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setMessage(null);

    try {
      await sendOtp({ mobile });
      setStep('verify');
      setMessage('OTP sent to your mobile number.');
    } catch (err) {
      setError('Could not send OTP. Please verify your number and try again.');
    }
  }

  async function confirmOtp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setMessage(null);

    try {
      await verifyOtp({ mobile, otp });
      setMessage('Login successful. Redirecting to your orders…');
      window.location.href = '/orders';
    } catch (err) {
      setError('OTP verification failed. Please try again.');
    }
  }

  return (
    <div className="page-content page-center">
      <div className="auth-card">
        <span className="eyebrow">Secure Access</span>
        <h1 style={{ marginBottom: 'var(--space-4)' }}>Login or Sign Up</h1>
        {step === 'request' ? (
          <form onSubmit={requestOtp} className="auth-form">
            <Input
              label="Mobile number"
              type="tel"
              pattern="[0-9]{10}"
              placeholder="Enter 10-digit mobile number"
              value={mobile}
              onChange={(event) => setMobile(event.target.value)}
              required
            />
            <Button type="submit">Send OTP</Button>
          </form>
        ) : (
          <form onSubmit={confirmOtp} className="auth-form">
            <Input
              label="Verification code"
              type="text"
              placeholder="Enter OTP"
              value={otp}
              onChange={(event) => setOtp(event.target.value)}
              required
            />
            <Button type="submit">Verify OTP</Button>
            <Button variant="secondary" type="button" onClick={() => setStep('request')}>
              Use another number
            </Button>
          </form>
        )}
        {message && <p className="status-success" style={{ marginTop: 'var(--space-3)', padding: 'var(--space-3)', background: 'var(--color-surface-alt)', borderRadius: 'var(--radius-sm)' }}>{message}</p>}
        {error && <p className="status-error" style={{ marginTop: 'var(--space-3)', padding: 'var(--space-3)', background: 'var(--color-surface-alt)', borderRadius: 'var(--radius-sm)' }}>{error}</p>}
      </div>
    </div>
  );
}
