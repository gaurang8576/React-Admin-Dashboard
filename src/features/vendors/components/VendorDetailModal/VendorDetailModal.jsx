import Modal from '../../../../components/ui/Modal/Modal';
import './VendorDetailModal.css';

const VendorDetailModal = ({ vendor, onClose }) => {
  if (!vendor) return null;
  const rows = [
    { label: 'Vendor Name', value: vendor.vendorName || vendor.name },
    { label: 'Contact No',  value: vendor.contactNo  || vendor.contact },
    { label: 'Email ID',    value: vendor.emailId    || vendor.email },
  ];
  return (
    <Modal
      title="Vendor Details"
      onClose={onClose}
      footer={<button onClick={onClose} className="btn-secondary">Close</button>}
    >
      <div className="vendor-detail-list">
        {rows.map(({ label, value }) => (
          <div key={label} className="vendor-detail-row">
            <span className="detail-label">{label}</span>
            <span className="detail-value">{value || 'N/A'}</span>
          </div>
        ))}
      </div>
    </Modal>
  );
};

export default VendorDetailModal;
