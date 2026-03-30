import { useState } from 'react';
import Modal from '../../../../components/ui/Modal/Modal';
import './VendorAddModal.css';

const FIELDS = [
  { key: 'vendorName', label: 'Vendor Name', type: 'text' },
  { key: 'contactNo',  label: 'Contact No',  type: 'text' },
  { key: 'emailId',    label: 'Email ID',    type: 'email' },
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validate = (form) => {
  const errors = {};
  if (!form.vendorName.trim()) errors.vendorName = 'Vendor name is required';
  if (!form.contactNo.trim())  errors.contactNo  = 'Contact number is required';
  if (!form.emailId.trim())    errors.emailId    = 'Email is required';
  else if (!EMAIL_RE.test(form.emailId)) errors.emailId = 'Enter a valid email address';
  return errors;
};

const VendorAddModal = ({ onClose, onSubmit, loading }) => {
  const [form, setForm] = useState({ vendorName: '', contactNo: '', emailId: '' });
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
      title="Add New Vendor"
      onClose={onClose}
      footer={
        <>
          <button onClick={onClose} className="btn-secondary">Cancel</button>
          <button onClick={handleSubmit} disabled={loading} className="btn-primary">
            {loading ? 'Adding…' : 'Add Vendor'}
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

export default VendorAddModal;
