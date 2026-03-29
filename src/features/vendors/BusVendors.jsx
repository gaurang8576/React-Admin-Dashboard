import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import Navbar from '../../components/layout/Navbar/Navbar';
import SearchBar from '../../components/ui/SearchBar/SearchBar';
import SortDropdown from '../../components/ui/SortDropdown/SortDropdown';
import DataTable from '../../components/ui/DataTable/DataTable';
import VendorIdModal from './components/VendorIdModal/VendorIdModal';
import VendorDetailModal from './components/VendorDetailModal/VendorDetailModal';
import useSearch from '../../hooks/useSearch';
import { getAllVendors, getVendorById } from '../../services/vendorService';
import { VENDOR_COLUMNS } from '../../data/tableColumns';
import './BusVendors.css';

const getVendorName = (v) => (v.vendorName || v.name || '').trim();

const BusVendors = () => {
  const navigate = useNavigate();

  const [vendors, setVendors] = useState([]);
  const [sortOrder, setSortOrder] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [vendorId, setVendorId] = useState('');
  const [showIdModal, setShowIdModal] = useState(false);
  const [vendorResult, setVendorResult] = useState(null);
  const [showResultModal, setShowResultModal] = useState(false);
  const [fetchingVendor, setFetchingVendor] = useState(false);

  const {
    searchTerm, setSearchTerm, filteredItems,
    dropdownItems, showDropdown,
    handleSearch, handleClear, handleDropdownSelect,
  } = useSearch(vendors, getVendorName);

  // ✅ No manual auth check here — ProtectedRoute in App.jsx handles guarding
  useEffect(() => { fetchVendors(); }, []);

  const fetchVendors = async () => {
    try {
      setLoading(true); setError('');
      const { ok, data } = await getAllVendors();
      if (ok) setVendors(data.data || data);
      else setError('Failed to fetch vendors');
    } catch { setError('Something went wrong'); }
    finally { setLoading(false); }
  };

  const handleGetById = async () => {
    if (!vendorId.trim()) return;
    try {
      setFetchingVendor(true);
      const { ok, data } = await getVendorById(vendorId);
      if (ok && data.vendorId) { setVendorResult(data); setShowResultModal(true); }
      else toast.error('Vendor not found');
    } catch { toast.error('Something went wrong'); }
    finally { setFetchingVendor(false); }
  };

  const getSorted = () => {
    const sorted = [...filteredItems];
    if (sortOrder === 'asc') sorted.sort((a, b) => getVendorName(a).localeCompare(getVendorName(b)));
    if (sortOrder === 'desc') sorted.sort((a, b) => getVendorName(b).localeCompare(getVendorName(a)));
    return sorted;
  };

  return (
    <div className="vendors-page">
      <Navbar title="Bus Vendors">
        <button onClick={() => navigate('/home')} className="btn-secondary">← Back to Dashboard</button>
      </Navbar>

      <div className="vendors-content">
        <div className="vendors-toolbar">
          <div className="vendors-search-container">
            <SearchBar
              searchTerm={searchTerm} onChange={setSearchTerm}
              onSearch={handleSearch} onClear={handleClear}
              dropdownItems={dropdownItems} showDropdown={showDropdown}
              onDropdownSelect={handleDropdownSelect} getLabel={getVendorName}
              placeholder="Search by name..."
            />
          </div>
          <SortDropdown sortOrder={sortOrder} setSortOrder={setSortOrder} />
          <button onClick={() => setShowIdModal(true)} className="btn-success">Get Vendor by ID</button>
        </div>

        {loading && <p className="status-loading">Loading vendors…</p>}
        {error && <p className="status-error">{error}</p>}

        {!loading && !error && (
          <DataTable
            columns={VENDOR_COLUMNS}
            rows={getSorted()}
            emptyMessage="No vendors found"
            renderRow={(v, i) => (
              <tr key={v.vendorId || i}>
                <td>{v.vendorName || v.name || 'N/A'}</td>
                <td>{v.contactNo || v.contact || v.phone || 'N/A'}</td>
                <td className="truncate">{v.emailId || v.email || 'N/A'}</td>
              </tr>
            )}
          />
        )}
      </div>

      {showIdModal && (
        <VendorIdModal
          vendorId={vendorId} onChange={setVendorId}
          onSearch={handleGetById}
          onClose={() => { setShowIdModal(false); setVendorId(''); }}
          loading={fetchingVendor}
        />
      )}
      {showResultModal && vendorResult && (
        <VendorDetailModal
          vendor={vendorResult}
          onClose={() => { setShowResultModal(false); setVendorResult(null); setVendorId(''); }}
        />
      )}
    </div>
  );
};

export default BusVendors;
