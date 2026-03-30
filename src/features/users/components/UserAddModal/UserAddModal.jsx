import { useState } from 'react';
import Modal from '../../../../components/ui/Modal/Modal';
import './UserAddModal.css';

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

const UserAddModal = ({ onClose, onSubmit, loading }) => {
  const [form, setForm] = useState({ fullName: '', role: '', email: '', project: '' });
  const [errors, setErrors] = useState({});

  const handleChange = (key, value) => {
    setForm(prev => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors(prev => ({ ...prev, [key]: '' }));
  };

  const handleSubmit = () => {
    const errs = validate(form);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    onSubmit(form);
  };

  return (
    <Modal
      title="Add New Staff"
      onClose={onClose}
      footer={
        <>
          <button onClick={onClose} className="btn-secondary">Cancel</button>
          <button onClick={handleSubmit} disabled={loading} className="btn-primary">
            {loading ? 'Adding…' : 'Add Staff'}
          </button>
        </>
      }
    >
      {FIELDS.map(({ key, label, type }) => (
        <div key={key} className="add-field-group">
          <label className="add-field-label">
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
            <span className="add-field-error">{errors[key]}</span>
          )}
        </div>
      ))}
    </Modal>
  );
};

export default UserAddModal;
