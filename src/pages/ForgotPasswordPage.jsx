import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../content/AuthContext';
import { validateEmail } from '../utils/validation';
import '../components/Auth/Auth.css';

const ForgotPassword = () => {
  const { resetPassword } = useAuth();
  const [step, setStep] = useState('email'); // email, code, newPassword, success
  const [formData, setFormData] = useState({
    email: '',
    resetCode: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleEmailSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    if (!formData.email) {
      setErrors({ email: 'Email is required' });
      return;
    }

    if (!validateEmail(formData.email)) {
      setErrors({ email: 'Please enter a valid email address' });
      return;
    }

    setLoading(true);
    try {
      const result = await resetPassword(formData.email, 'sendCode');
      if (result.success) {
        setMessage('A reset code has been sent to your email');
        setStep('code');
      } else {
        setErrors({ email: result.message || 'Error sending reset code' });
      }
    } catch (error) {
      setErrors({ email: 'An error occurred. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  const handleCodeSubmit = (e) => {
    e.preventDefault();
    setMessage('');

    if (!formData.resetCode) {
      setErrors({ resetCode: 'Reset code is required' });
      return;
    }

    // Simple validation: code should be 6 digits
    if (!/^\d{6}$/.test(formData.resetCode)) {
      setErrors({ resetCode: 'Please enter a valid 6-digit code' });
      return;
    }

    setStep('newPassword');
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    const newErrors = {};

    if (!formData.newPassword) {
      newErrors.newPassword = 'New password is required';
    } else if (formData.newPassword.length < 6) {
      newErrors.newPassword = 'Password must be at least 6 characters';
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.newPassword !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    try {
      const result = await resetPassword(formData.email, 'resetPassword', {
        code: formData.resetCode,
        newPassword: formData.newPassword
      });

      if (result.success) {
        setStep('success');
      } else {
        setErrors({ password: result.message || 'Error resetting password' });
      }
    } catch (error) {
      setErrors({ password: 'An error occurred. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        {step === 'success' ? (
          <div className="auth-form-container">
            <h2>Password Reset Successful</h2>
            <div className="success-message">
              <p>Your password has been reset successfully.</p>
              <p>You can now login with your new password.</p>
            </div>
            <Link to="/login" className="submit-btn" style={{ textDecoration: 'none', display: 'block', textAlign: 'center' }}>
              Back to Login
            </Link>
          </div>
        ) : (
          <div className="auth-form-container">
            <h2>Reset Your Password</h2>

            {message && <div className="success-alert">{message}</div>}

            <form onSubmit={step === 'email' ? handleEmailSubmit : step === 'code' ? handleCodeSubmit : handlePasswordSubmit}>
              {step === 'email' && (
                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your registered email"
                    className={errors.email ? 'error' : ''}
                  />
                  {errors.email && <span className="error-text">{errors.email}</span>}
                </div>
              )}

              {step === 'code' && (
                <div className="form-group">
                  <label htmlFor="resetCode">Reset Code</label>
                  <p className="info-text">Check your email for the 6-digit reset code</p>
                  <input
                    type="text"
                    id="resetCode"
                    name="resetCode"
                    value={formData.resetCode}
                    onChange={handleChange}
                    placeholder="Enter 6-digit code"
                    maxLength="6"
                    className={errors.resetCode ? 'error' : ''}
                  />
                  {errors.resetCode && <span className="error-text">{errors.resetCode}</span>}
                </div>
              )}

              {step === 'newPassword' && (
                <>
                  <div className="form-group">
                    <label htmlFor="newPassword">New Password</label>
                    <input
                      type="password"
                      id="newPassword"
                      name="newPassword"
                      value={formData.newPassword}
                      onChange={handleChange}
                      placeholder="Enter new password (min 6 characters)"
                      className={errors.newPassword ? 'error' : ''}
                    />
                    {errors.newPassword && <span className="error-text">{errors.newPassword}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="confirmPassword">Confirm Password</label>
                    <input
                      type="password"
                      id="confirmPassword"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      placeholder="Confirm your password"
                      className={errors.confirmPassword ? 'error' : ''}
                    />
                    {errors.confirmPassword && <span className="error-text">{errors.confirmPassword}</span>}
                  </div>
                </>
              )}

              {errors.password && <div className="error-message">{errors.password}</div>}

              <button type="submit" className="submit-btn" disabled={loading}>
                {loading ? 'Processing...' : step === 'email' ? 'Send Reset Code' : step === 'code' ? 'Verify Code' : 'Reset Password'}
              </button>
            </form>

            <div className="auth-footer">
              <p>
                Remember your password?{' '}
                <Link to="/login" className="toggle-btn">
                  Login here
                </Link>
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ForgotPassword;
