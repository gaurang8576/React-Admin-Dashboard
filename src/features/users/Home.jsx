import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/useAuth';
import Navbar   from '../../components/layout/Navbar/Navbar';
import UserMenu from '../../components/ui/UserMenu/UserMenu';
import SearchBar from '../../components/ui/SearchBar/SearchBar';
import SortDropdown from '../../components/ui/SortDropdown/SortDropdown';
import UserList from './components/UserList/UserList';
import BusVendors from '../vendors/BusVendors';
import VendorIdModal from '../vendors/components/VendorIdModal/VendorIdModal';
import VendorDetailModal from '../vendors/components/VendorDetailModal/VendorDetailModal';
import useSearch from '../../hooks/useSearch';
import { getAllUsers } from '../../services/userService';
import { getAllVendors, getVendorById } from '../../services/vendorService';
import './Home.css';

const getUserName = (u) => (u.fullName || `${u.name || ''} ${u.surname || ''}`).trim();
const getVendorName = (v) => (v.vendorName || v.name || '').trim();

const Home = () => {
  const { logout } = useAuth();
  
  // Data States
  const [activeTab, setActiveTab] = useState('staff');
  const [usersList, setUsersList] = useState([]);
  const [vendorsList, setVendorsList] = useState([]);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [loadingVendors, setLoadingVendors] = useState(false);
  const [error, setError] = useState('');

  // Shared Toolbar State
  const [sortOrder, setSortOrder] = useState('');

  // Modals for Vendor
  const [vendorId, setVendorId] = useState('');
  const [showIdModal, setShowIdModal] = useState(false);
  const [vendorResult, setVendorResult] = useState(null);
  const [showResultModal, setShowResultModal] = useState(false);
  const [fetchingVendor, setFetchingVendor] = useState(false);

  // Active Data Selection for Search/Sort
  const activeData = activeTab === 'staff' ? usersList : vendorsList;
  const activeLabelGetter = activeTab === 'staff' ? getUserName : getVendorName;

  const {
    searchTerm, setSearchTerm, filteredItems,
    dropdownItems, showDropdown,
    handleSearch, handleClear, handleDropdownSelect,
  } = useSearch(activeData, activeLabelGetter);

  // Clear search and sort when tab changes
  useEffect(() => {
    handleClear();
    setSortOrder('');
  }, [activeTab]);

  const fetchUsers = async () => {
    try {
      setLoadingUsers(true); setError('');
      const token = localStorage.getItem('token');
      const { ok, data } = await getAllUsers(token);
      if (ok) setUsersList(data.data || data);
      else setError('Failed to fetch users');
    } catch { setError('Something went wrong'); }
    finally { setLoadingUsers(false); }
  };

  const fetchVendors = async () => {
    try {
      setLoadingVendors(true); setError('');
      const { ok, data } = await getAllVendors();
      if (ok) setVendorsList(data.data || data);
    } catch { setError('Something went wrong fetching vendors'); }
    finally { setLoadingVendors(false); }
  };

  useEffect(() => { 
    fetchUsers(); 
    fetchVendors(); 
  }, []);

  const handleGetVendorById = async () => {
    if (!vendorId.trim()) return;
    try {
      setFetchingVendor(true);
      const { ok, data } = await getVendorById(vendorId);
      if (ok && data.vendorId) { setVendorResult(data); setShowResultModal(true); }
      else toast.error('Vendor not found');
    } catch { toast.error('Something went wrong'); }
    finally { setFetchingVendor(false); }
  };

  const getSortedItems = () => {
    const sorted = [...filteredItems];
    if (sortOrder === 'asc') sorted.sort((a, b) => activeLabelGetter(a).localeCompare(activeLabelGetter(b)));
    if (sortOrder === 'desc') sorted.sort((a, b) => activeLabelGetter(b).localeCompare(activeLabelGetter(a)));
    return sorted;
  };

  const sortedData = getSortedItems();

  return (
    <div className="home-page">
      <Navbar title="Dashboard">
        <UserMenu />
      </Navbar>

      <div className="home-dashboard-layout">
        {/* --- STICKY TOOLBAR --- */}
        <div className="sticky-toolbar">
          <div className="toolbar-search-container">
            <SearchBar
              searchTerm={searchTerm} onChange={setSearchTerm}
              onSearch={handleSearch} onClear={handleClear}
              dropdownItems={dropdownItems} showDropdown={showDropdown}
              onDropdownSelect={handleDropdownSelect} getLabel={activeLabelGetter}
              placeholder={`Search ${activeTab === 'staff' ? 'staff...' : 'vendors...'}`}
            />
          </div>
          <SortDropdown sortOrder={sortOrder} setSortOrder={setSortOrder} />
          {activeTab === 'vendors' && (
            <button onClick={() => setShowIdModal(true)} className="btn-success">Get Vendor by ID</button>
          )}
        </div>

        {/* --- TABS --- */}
        <div className="tabs-container">
          <button 
            className={`tab-btn ${activeTab === 'staff' ? 'active' : ''}`}
            onClick={() => setActiveTab('staff')}
          >
            Staff
          </button>
          <button 
            className={`tab-btn ${activeTab === 'vendors' ? 'active' : ''}`}
            onClick={() => setActiveTab('vendors')}
          >
            Vendors
          </button>
        </div>

        {/* --- CONTENT AREA --- */}
        <div className="home-content-area">
          {error && <p className="home-error">{error}</p>}
          
          {activeTab === 'staff' && (
            loadingUsers ? <p className="home-loading">Loading users...</p> 
            : <UserList filteredSortedUsers={sortedData} onUsersUpdated={setUsersList} />
          )}

          {activeTab === 'vendors' && (
            loadingVendors ? <p className="home-loading">Loading vendors...</p> 
            : <BusVendors filteredSortedVendors={sortedData} />
          )}
        </div>
      </div>

      {showIdModal && (
        <VendorIdModal
          vendorId={vendorId} onChange={setVendorId}
          onSearch={handleGetVendorById}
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

export default Home;
