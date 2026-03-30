import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import Navbar from '../../components/layout/Navbar/Navbar';
import UserMenu from '../../components/ui/UserMenu/UserMenu';
import SearchBar from '../../components/ui/SearchBar/SearchBar';
import SortDropdown from '../../components/ui/SortDropdown/SortDropdown';
import AddButton from '../../components/ui/AddButton/AddButton';
import UserList from './components/UserList/UserList';
import UserAddModal from './components/UserAddModal/UserAddModal';
import BusVendors from '../vendors/BusVendors';
import VendorIdModal from '../vendors/components/VendorIdModal/VendorIdModal';
import VendorDetailModal from '../vendors/components/VendorDetailModal/VendorDetailModal';
import VendorAddModal from '../vendors/components/VendorAddModal/VendorAddModal';
import useSearch from '../../hooks/useSearch';
import { getAllUsers, addUser } from '../../services/userService';
import { getAllVendors, getVendorById, addVendor } from '../../services/vendorService';
import './Home.css'; 

const getUserName = (u) => (u.fullName || `${u.name || ''} ${u.surname || ''}`).trim();
const getVendorName = (v) => (v.vendorName || v.name || '').trim();

const Home = () => {
  // Data States
  const [activeTab, setActiveTab] = useState('staff');
  const [usersList, setUsersList] = useState([]);
  const [vendorsList, setVendorsList] = useState([]);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [loadingVendors, setLoadingVendors] = useState(false);
  const [error, setError] = useState('');

  // Shared Toolbar State
  const [sortOrder, setSortOrder] = useState('');

  // Modals for Actions
  const [showAddUserModal, setShowAddUserModal] = useState(false);
  const [showAddVendorModal, setShowAddVendorModal] = useState(false);
  const [addingUser, setAddingUser] = useState(false);
  const [addingVendor, setAddingVendor] = useState(false);

  // Modals for Vendor ID lookup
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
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

  const handleAddUser = async (form) => {
    setAddingUser(true);
    try {
      const payload = {
        userName: form.email,
        emailId: form.email,
        fullName: form.fullName,
        role: form.role,
        projectName: form.project,
        password: "User@123", // Default password
        createdDate: new Date().toISOString(),
        refreshToken: "",
        refreshTokenExpiryTime: new Date().toISOString()
      };
      const { ok, data } = await addUser(payload);
      if (ok && data?.result) {
        toast.success("Staff added successfully!");
        setShowAddUserModal(false);
        fetchUsers();
      } else {
        toast.error(data?.message || "Failed to add staff");
      }
    } catch {
      toast.error("Something went wrong");
    } finally {
      setAddingUser(false);
    }
  };

  const handleAddVendor = async (form) => {
    setAddingVendor(true);
    try {
      const { ok, data } = await addVendor(form);
      if (ok && data?.result) {
        toast.success("Vendor added successfully!");
        setShowAddVendorModal(false);
        fetchVendors();
      } else {
        toast.error(data?.message || "Failed to add vendor");
      }
    } catch {
      toast.error("Something went wrong");
    } finally {
      setAddingVendor(false);
    }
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
        <div className="sticky-header">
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

          <div className="toolbar-right-actions">
            <SortDropdown sortOrder={sortOrder} setSortOrder={setSortOrder} />
            {activeTab === 'vendors' && (
              <button onClick={() => setShowIdModal(true)} className="btn-success">Get Vendor by ID</button>
            )}
            <AddButton
              label={activeTab === 'staff' ? 'Staff' : 'Vendor'}
              onClick={() => {
                if (activeTab === 'staff') setShowAddUserModal(true);
                else setShowAddVendorModal(true);
              }}
            />
          </div>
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

        {showAddUserModal && (
          <UserAddModal
            onClose={() => setShowAddUserModal(false)}
            onSubmit={handleAddUser}
            loading={addingUser}
          />
        )}

        {showAddVendorModal && (
          <VendorAddModal
            onClose={() => setShowAddVendorModal(false)}
            onSubmit={handleAddVendor}
            loading={addingVendor}
          />
        )}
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