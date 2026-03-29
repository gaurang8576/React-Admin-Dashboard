import Modal from '../../../../components/ui/Modal/Modal';
import './UserDeleteModal.css';

const UserDeleteModal = ({ onConfirm, onClose }) => (
  <Modal title="Confirm Delete" onClose={onClose} size="sm">
    <p className="delete-confirm-text">Are you sure you want to delete this user?</p>
    <div className="delete-modal-actions">
      <button onClick={onClose} className="btn-secondary">Cancel</button>
      <button onClick={onConfirm} className="btn-danger">Delete</button>
    </div>
  </Modal>
);

export default UserDeleteModal;
