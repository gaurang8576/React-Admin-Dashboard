import SearchIcon from '../icons/SearchIcon';
import XIcon from '../icons/XIcon';
import './SearchBar.css';

/**
 * Reusable search bar with live dropdown suggestions.
 * Props:
 *   searchTerm, onChange, onSearch, onClear
 *   dropdownItems, showDropdown, onDropdownSelect, getLabel
 *   placeholder (optional)
 */
const SearchBar = ({
  searchTerm,
  onChange,
  onSearch,
  onClear,
  dropdownItems = [],
  showDropdown = false,
  onDropdownSelect,
  getLabel,
  placeholder = 'Search...',
}) => (
  <div className="search-bar-wrapper">
    <div className="search-bar-input">
      <input
        type="text"
        placeholder={placeholder}
        value={searchTerm}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => { if (e.key === 'Enter') onSearch(); }}
      />
      {searchTerm && (
        <span className="search-bar-icon clear" onClick={onClear}>
          <XIcon width={18} height={18} />
        </span>
      )}
      <span className="search-bar-icon" onClick={onSearch}>
        <SearchIcon width={18} height={18} />
      </span>
    </div>

    {showDropdown && dropdownItems.length > 0 && (
      <ul className="search-bar-dropdown">
        {dropdownItems.map((item, i) => (
          <li key={i} onClick={() => onDropdownSelect(item)}>
            {getLabel(item)}
          </li>
        ))}
      </ul>
    )}
  </div>
);

export default SearchBar;
