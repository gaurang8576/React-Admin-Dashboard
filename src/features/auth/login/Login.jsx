import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../context/AuthContext';
import { loginUser } from '../../../services/authService';
import EyeIcon    from '../../../components/ui/icons/EyeIcon';
import EyeOffIcon from '../../../components/ui/icons/EyeOffIcon';
import './Login.css';


const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [formData, setFormData]       = useState({ username: '', password: '' });
  const [errors, setErrors]           = useState({});
  const [authMessage, setAuthMessage] = useState({ type: '', text: '' });
  const [isLoading, setIsLoading]     = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const validate = () => {
    const e = {};
    if (!formData.username.trim()) e.username = 'Username is required';
    else if (formData.username.length < 3) e.username = 'Username must be at least 3 characters';
    if (!formData.password) e.password = 'Password is required';
    else if (formData.password.length < 6) e.password = 'Password must be at least 6 characters';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
    if (authMessage.text) setAuthMessage({ type: '', text: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setIsLoading(true);
    setAuthMessage({ type: '', text: '' });
    try {
      const { ok, data } = await loginUser({ userName: formData.username, password: formData.password });
      if (ok && data.result === true) {
        const token = data.data?.userId?.toString() || data.token || 'logged-in';
        login(token);
        localStorage.setItem('loggedInUser', JSON.stringify(data));
        setAuthMessage({ type: 'success', text: 'Login successful! Redirecting...' });
        setTimeout(() => navigate('/home'), 800);
      } else {
        setAuthMessage({ type: 'error', text: data?.message || 'Invalid credentials' });
        setIsLoading(false);
      }
    } catch {
      setAuthMessage({ type: 'error', text: 'API Error' });
      setIsLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-wrapper">
        <div className="login-card">
          <div className="login-top-bar" />
          <div className="login-header">
            <h1 className="login-title">Welcome Back</h1>
            <p className="login-subtitle">Sign in to continue</p>
          </div>
          <form onSubmit={handleSubmit} className="login-form">
            {authMessage.text && <div className={`auth-message ${authMessage.type}`}>{authMessage.text}</div>}

            <div className="input-group">
              <label htmlFor="username" className="input-label">Username</label>
              <input id="username" type="text" name="username" value={formData.username}
                onChange={handleChange} placeholder="Enter your username"
                disabled={isLoading} autoComplete="username"
                className={`input-field ${errors.username ? 'input-error' : ''}`} />
              {errors.username && <span className="error-text">{errors.username}</span>}
            </div>

            <div className="input-group">
              <label htmlFor="password" className="input-label">Password</label>
              <div className="password-wrapper">
                <input id="password" type={showPassword ? 'text' : 'password'} name="password"
                  value={formData.password} onChange={handleChange}
                  placeholder="Enter your password" disabled={isLoading}
                  autoComplete="current-password"
                  className={`input-field password-input ${errors.password ? 'input-error' : ''}`} />
                <button type="button" onClick={() => setShowPassword(p => !p)}
                  disabled={isLoading} className="password-toggle">
                  {showPassword ? <EyeOffIcon /> : <EyeIcon />}
                </button>
              </div>
              {errors.password && <span className="error-text">{errors.password}</span>}
            </div>

            <button type="submit" disabled={isLoading} className="submit-btn">
              {isLoading ? <><span className="spinner" />Signing in...</> : 'Sign In'}
            </button>
          </form>
          <div className="login-footer">
            <p className="footer-text">
              Don't have an account?{' '}
              <button onClick={() => navigate('/register')} disabled={isLoading} className="register-link">
                Create one
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
