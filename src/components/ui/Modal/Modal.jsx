import XIcon from '../icons/XIcon';
import './Modal.css';

/**
 * Generic modal wrapper.
 * Props:
 *   title     - Header title string
 *   onClose   - Close handler (renders X button if provided)
 *   children  - Modal body content
 *   footer    - Footer JSX (buttons etc.)
 *   size      - 'sm' for a narrower card (default is standard width)
 */
const Modal = ({ title, onClose, children, footer, size }) => (
  <div className="modal-overlay">
    <div className={`modal-card ${size === 'sm' ? 'sm' : ''}`}>
      <div className="modal-header">
        <h2 className="modal-title">{title}</h2>
        {onClose && (
          <button className="modal-close-btn" onClick={onClose}>
            <XIcon width={20} height={20} />
          </button>
        )}
      </div>
      <div className="modal-body">{children}</div>
      {footer && <div className="modal-footer">{footer}</div>}
    </div>
  </div>
);

export default Modal;
