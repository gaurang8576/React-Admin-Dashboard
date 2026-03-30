import './AddButton.css';

const AddButton = ({ label, onClick }) => {
  return (
    <button className="add-action-btn" onClick={onClick}>
      <span className="add-icon">+</span> Add {label}
    </button>
  );
};

export default AddButton;
