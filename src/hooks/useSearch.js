import { useState, useMemo, useCallback } from 'react';

/**
 * Reusable search hook.
 *
 * Uses useMemo for derived state (filteredItems, dropdownItems) instead of
 * useEffect + setState, which avoids cascading re-renders.
 *
 * @param {Array}    list     - The full list to search through
 * @param {Function} getLabel - Extracts the searchable string from an item
 */
const useSearch = (list, getLabel) => {
  const [searchTerm, setSearchTermInternal] = useState('');
  const [showDropdown, setShowDropdown]     = useState(false);

  // ── Derived state — pure computation, no effects needed ──

  /** Filtered list shown in the table. Updates live as searchTerm changes. */
  const filteredItems = useMemo(() => {
    if (!searchTerm.trim()) return list || [];
    const lower = searchTerm.toLowerCase();
    return (list || []).filter(item =>
      getLabel(item).toLowerCase().includes(lower)
    );
  }, [list, searchTerm, getLabel]);

  /** Suggestions shown in the dropdown — same as filteredItems when typing. */
  const dropdownItems = useMemo(() => {
    if (!searchTerm.trim()) return [];
    return filteredItems;
  }, [filteredItems, searchTerm]);

  // ── Handlers ──

  /** Updates the search term and shows the dropdown while the user is typing. */
  const setSearchTerm = useCallback((term) => {
    setSearchTermInternal(term);
    setShowDropdown(!!term.trim());
  }, []);

  /** Called on Enter / search button — collapses the dropdown. */
  const handleSearch = useCallback(() => {
    setShowDropdown(false);
  }, []);

  /** Clears the search entirely. */
  const handleClear = useCallback(() => {
    setSearchTermInternal('');
    setShowDropdown(false);
  }, []);

  /** Called when the user picks a suggestion from the dropdown. */
  const handleDropdownSelect = useCallback((item) => {
    setSearchTermInternal(getLabel(item));
    setShowDropdown(false);
  }, [getLabel]);

  return {
    searchTerm,
    setSearchTerm,
    filteredItems,
    dropdownItems,
    showDropdown: showDropdown && dropdownItems.length > 0,
    handleSearch,
    handleClear,
    handleDropdownSelect,
  };
};

export default useSearch;
