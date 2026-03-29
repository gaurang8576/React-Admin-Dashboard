import { useState } from 'react';
import Modal from '../../../../components/ui/Modal/Modal';
import './UserUpdateModal.css';

/* ── Validation rules ── */
const FIELDS = [
  { key: 'fullName', label: 'Full Name', type: 'text' },
  { key: 'role',     label: 'Role',      type: 'text' },
  { key: 'email',    label: 'Email',     type: 'email' },
  { key: 'project',  label: 'Project',   type: 'text' },
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validate = (form) => {
  const errors = {};
  if (!form.fullName.trim()) errors.fullName = 'Full name is required';
  if (!form.role.trim())     errors.role     = 'Role is required';
  if (!form.email.trim())    errors.email    = 'Email is required';
  else if (!EMAIL_RE.test(form.email)) errors.email = 'Enter a valid email address';
  if (!form.project.trim())  errors.project  = 'Project is required';
  return errors;
};

const UserUpdateModal = ({ form, onChange, onSubmit, onClose, loading }) => {
  const [errors, setErrors] = useState({});

  const handleChange = (key, value) => {
    onChange(key, value);
    // Clear the error for this field as the user types
    if (errors[key]) setErrors(prev => ({ ...prev, [key]: '' }));
  };

  const handleSubmit = () => {
    const errs = validate(form);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    onSubmit();
  };

  return (
    <Modal
      title="Update User"
      onClose={onClose}
      footer={
        <>
          <button onClick={onClose} className="btn-secondary">Cancel</button>
          <button onClick={handleSubmit} disabled={loading} className="btn-primary">
            {loading ? 'Updating…' : 'Update'}
          </button>
        </>
      }
    >
      {FIELDS.map(({ key, label, type }) => (
        <div key={key} className="update-field-group">
          <label className="update-field-label">
            {label} <span className="required-star">*</span>
          </label>
          <input
            type={type}
            value={form[key]}
            onChange={(e) => handleChange(key, e.target.value)}
            className={`input-field ${errors[key] ? 'input-error' : ''}`}
            disabled={loading}
          />
          {errors[key] && (
            <span className="update-field-error">{errors[key]}</span>
          )}
        </div>
      ))}
    </Modal>
  );
};

export default UserUpdateModal;
