import Modal from '../../../../components/ui/Modal/Modal';

/**
 * Modal to enter a vendor ID and fetch by ID.
 */
const VendorIdModal = ({ vendorId, onChange, onSearch, onClose, loading }) => (
  <Modal
    title="Get Vendor by ID"
    onClose={onClose}
    size="sm"
    footer={
      <>
        <button onClick={onClose} className="btn-secondary">Cancel</button>
        <button onClick={onSearch} disabled={loading} className="btn-success">
          {loading ? 'Searching...' : 'Search'}
        </button>
      </>
    }
  >
    <div className="input-group">
      <label className="input-label">Vendor ID</label>
      <input
        type="text"
        placeholder="Enter vendor ID..."
        value={vendorId}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => { if (e.key === 'Enter') onSearch(); }}
        className="input-field"
      />
    </div>
  </Modal>
);

export default VendorIdModal;
