import React, { useState } from 'react';
import { useAuth } from '../../../context/AuthContext';
import { useApp } from '../../../context/AppContext';
import { Button } from '../../common/Button';
import { Modal } from '../../common/Modal';
import { Sparkles, Eye, EyeOff, Lock, Mail, ArrowRight } from 'lucide-react';

export function LoginView() {
  const { login } = useAuth();
  const { addToast } = useApp();

  const [email, setEmail] = useState('arun.kumar@northstar.example.com');
  const [password, setPassword] = useState('••••••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isForgotModalOpen, setIsForgotModalOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    login(email, password);
    addToast('Welcome back to PeopleFlow!', 'success', 'Signed In');
  };

  const handleResetSubmit = (e) => {
    e.preventDefault();
    setIsForgotModalOpen(false);
    addToast(`Password reset link sent to ${resetEmail || email}`, 'success', 'Reset Link Sent');
  };

  return (
    <div style={{
      minHeight: '100vh',
      width: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: 'var(--bg-app)',
      padding: '1.5rem'
    }}>
      <div className="pf-card" style={{ width: '100%', maxWidth: '440px', padding: '2.5rem 2rem' }}>
        {/* Logo Header */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{
            width: 48,
            height: 48,
            borderRadius: 'var(--radius-lg)',
            background: 'linear-gradient(135deg, #2563eb, #7c3aed)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#ffffff',
            marginBottom: '0.75rem'
          }}>
            <Sparkles size={28} />
          </div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)' }}>PEOPLEFLOW</h2>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>People. Work. Simplified.</p>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Email Field */}
          <div className="pf-form-group">
            <label className="pf-label">Work Email Address</label>
            <div style={{ position: 'relative' }}>
              <Mail size={16} style={{ position: 'absolute', left: 12, top: 12, color: 'var(--slate-400)' }} />
              <input
                type="email"
                className="pf-input"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="name@company.com"
                required
                style={{ paddingLeft: '2.4rem' }}
              />
            </div>
          </div>

          {/* Password Field */}
          <div className="pf-form-group">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <label className="pf-label">Password</label>
              <button
                type="button"
                onClick={() => setIsForgotModalOpen(true)}
                style={{ background: 'none', border: 'none', color: 'var(--primary-600)', fontSize: '0.775rem', cursor: 'pointer' }}
              >
                Forgot Password?
              </button>
            </div>
            <div style={{ position: 'relative' }}>
              <Lock size={16} style={{ position: 'absolute', left: 12, top: 12, color: 'var(--slate-400)' }} />
              <input
                type={showPassword ? 'text' : 'password'}
                className="pf-input"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                style={{ paddingLeft: '2.4rem', paddingRight: '2.4rem' }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{ position: 'absolute', right: 12, top: 12, background: 'none', border: 'none', color: 'var(--slate-400)', cursor: 'pointer' }}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {/* Remember Me */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
            <input
              type="checkbox"
              id="remember"
              checked={rememberMe}
              onChange={e => setRememberMe(e.target.checked)}
            />
            <label htmlFor="remember" style={{ fontSize: '0.825rem', color: 'var(--text-secondary)', cursor: 'pointer' }}>
              Keep me signed in on this device
            </label>
          </div>

          <Button type="submit" variant="primary" size="lg" className="w-full" icon={ArrowRight} iconPosition="right">
            Sign In to PeopleFlow
          </Button>
        </form>

        <div style={{ marginTop: '2rem', textAlign: 'center', fontSize: '0.775rem', color: 'var(--slate-400)', borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
          Northstar Technologies Enterprise HRMS • Secure SSO Enabled
        </div>
      </div>

      {/* Forgot Password Modal */}
      <Modal
        isOpen={isForgotModalOpen}
        onClose={() => setIsForgotModalOpen(false)}
        title="Reset Password"
        footer={
          <>
            <Button variant="outline" onClick={() => setIsForgotModalOpen(false)}>Cancel</Button>
            <Button variant="primary" onClick={handleResetSubmit}>Send Reset Link</Button>
          </>
        }
      >
        <p style={{ marginBottom: '1rem', fontSize: '0.875rem' }}>
          Enter your work email address and we will send you instructions to reset your account password.
        </p>
        <div className="pf-form-group">
          <label className="pf-label">Work Email</label>
          <input
            type="email"
            className="pf-input"
            value={resetEmail || email}
            onChange={e => setResetEmail(e.target.value)}
          />
        </div>
      </Modal>
    </div>
  );
}
