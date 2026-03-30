import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { registerUser } from '../../../services/authService';
import './Register.css';

const Register = () => {
  const navigate  = useNavigate();
  const [formData, setFormData]       = useState({ name: '', surname: '', username: '', email: '', password: '' });
  const [errors, setErrors]           = useState({});
  const [authMessage, setAuthMessage] = useState({ type: '', text: '' });
  const [isLoading, setIsLoading]     = useState(false);

  const rules = {
    name:     (v) => !v.trim() ? 'Name is required' : !/^[A-Za-z]+$/.test(v) ? 'Only letters allowed' : '',
    surname:  (v) => !v.trim() ? 'Surname is required' : !/^[A-Za-z]+$/.test(v) ? 'Only letters allowed' : '',
    username: (v) => !v.trim() ? 'Username is required' : !/^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&]).+$/.test(v) ? 'Letter + number + symbol required' : '',
    email:    (v) => !v.trim() ? 'Email is required' : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? 'Enter a valid email' : '',
    password: (v) => !v ? 'Password is required' : !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{6,}$/.test(v) ? 'Must contain upper, lower, number & symbol' : '',
  };

  const validate = () => {
    const e = Object.fromEntries(Object.entries(rules).map(([k, fn]) => [k, fn(formData[k])]));
    setErrors(e);
    return Object.values(e).every(msg => !msg);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (authMessage.text) setAuthMessage({ type: '', text: '' });
    setErrors(prev => ({ ...prev, [name]: rules[name]?.(value) || '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setIsLoading(true);
    setAuthMessage({ type: '', text: '' });
    const payload = {
        userName: formData.username,
        emailId: formData.email,
        fullName: `${formData.name} ${formData.surname}`,
        password: formData.password,
        role: 'Customer',
        projectName: '',
        createdDate: new Date().toISOString(),
        refreshToken: '',
        refreshTokenExpiryTime: new Date().toISOString(),
      }
    try {
      const { ok, data } = await registerUser(payload);
      if (ok && data.result === true) {
        setAuthMessage({ type: 'success', text: 'Registration successful! Redirecting to login...' });
        setTimeout(() => navigate('/login'), 1500);
      } else {
        setAuthMessage({ type: 'error', text: data?.message || 'Registration failed' });
      }
    } catch {
      setAuthMessage({ type: 'error', text: 'API Error' });
    } finally {
      setIsLoading(false);
    }
  };

  const cls = (field) => `input-field ${errors[field] ? 'input-error' : ''}`;

  return (
    <div className="register-container">
      <div className="register-wrapper">
        <div className="register-card">
          <div className="register-top-bar" />
          <div className="register-header">
            <h1 className="register-title">Create Account</h1>
            <p className="register-subtitle">Register to get started</p>
          </div>
          <form onSubmit={handleSubmit} className="register-form">
            {authMessage.text && <div className={`auth-message ${authMessage.type}`}>{authMessage.text}</div>}

            <div className="form-row">
              {['name', 'surname'].map(field => (
                <div key={field} className="input-group">
                  <label className="input-label">{field.charAt(0).toUpperCase() + field.slice(1)}</label>
                  <input type="text" name={field} value={formData[field]} onChange={handleChange}
                    placeholder={field === 'name' ? 'First name' : 'Last name'}
                    disabled={isLoading} className={cls(field)} />
                  {errors[field] && <span className="error-text">{errors[field]}</span>}
                </div>
              ))}
            </div>

            {[
              { field: 'username', type: 'text',     label: 'Username',  ph: 'Choose a username' },
              { field: 'email',    type: 'email',    label: 'Email',     ph: 'Enter your email' },
              { field: 'password', type: 'password', label: 'Password',  ph: 'Create a password' },
            ].map(({ field, type, label, ph }) => (
              <div key={field} className="input-group">
                <label className="input-label">{label}</label>
                <input type={type} name={field} value={formData[field]} onChange={handleChange}
                  placeholder={ph} disabled={isLoading} className={cls(field)} />
                {errors[field] && <span className="error-text">{errors[field]}</span>}
              </div>
            ))}

            <button type="submit" disabled={isLoading} className="submit-btn">
              {isLoading ? 'Creating account...' : 'Create Account'}
            </button>
          </form>
          <div className="register-footer">
            <p className="footer-text">
              Already have an account?{' '}
              <button onClick={() => navigate('/login')} disabled={isLoading} className="login-link">Sign in</button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
