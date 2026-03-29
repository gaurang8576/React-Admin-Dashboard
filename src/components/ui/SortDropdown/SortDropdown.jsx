import './SortDropdown.css';

const SortDropdown = ({ sortOrder, setSortOrder }) => (
  <div className="sort-dropdown-wrapper">
    <span className="sort-label">Sort by:</span>
    <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
      <option value="">None</option>
      <option value="asc">A → Z</option>
      <option value="desc">Z → A</option>
    </select>
  </div>
);

export default SortDropdown;
