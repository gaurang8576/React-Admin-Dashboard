import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import SearchBar  from '../../../../components/ui/SearchBar/SearchBar';
import SortDropdown from '../../../../components/ui/SortDropdown/SortDropdown';
import DataTable  from '../../../../components/ui/DataTable/DataTable';
import Pagination from '../../../../components/ui/Pagination/Pagination';
import UserUpdateModal from '../UserUpdateModal/UserUpdateModal';
import UserDeleteModal from '../UserDeleteModal/UserDeleteModal';
import useSearch    from '../../../../hooks/useSearch';
import { deleteUser, updateUser } from '../../../../services/userService';
import { USER_COLUMNS }  from '../../../../data/tableColumns';
import { ITEMS_PER_PAGE } from '../../../../constants/appConfig';
import './UserList.css';

const getName = (u) => (u.fullName || `${u.name || ''} ${u.surname || ''}`).trim();

const UserList = ({ usersList: initialUsers }) => {
  const navigate = useNavigate();

  const [users, setUsers]         = useState(initialUsers || []);
  const [sortOrder, setSortOrder] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const [deletingId, setDeletingId]           = useState(null);
  const [selectedUserId, setSelectedUserId]   = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const [updatingUser, setUpdatingUser]       = useState(null);
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [updateForm, setUpdateForm] = useState({ fullName: '', role: '', email: '', project: '' });
  const [updating, setUpdating]     = useState(false);

  // Sync when parent re-fetches
  useEffect(() => { setUsers(initialUsers || []); }, [initialUsers]);

  const {
    searchTerm, setSearchTerm, filteredItems,
    dropdownItems, showDropdown,
    handleSearch, handleClear, handleDropdownSelect,
  } = useSearch(users, getName);

  // Reset to page 1 whenever the visible list changes (search / sort)
  useEffect(() => { setCurrentPage(1); }, [filteredItems, sortOrder]);

  const getSorted = () => {
    const sorted = [...filteredItems];
    if (sortOrder === 'asc')  sorted.sort((a, b) => getName(a).localeCompare(getName(b)));
    if (sortOrder === 'desc') sorted.sort((a, b) => getName(b).localeCompare(getName(a)));
    return sorted;
  };

  const sortedRows   = getSorted();
  const totalPages   = Math.ceil(sortedRows.length / ITEMS_PER_PAGE);
  const pagedRows    = sortedRows.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  );

  /* ── DELETE ── */
  const handleDelete = async (userId) => {
    try {
      setDeletingId(userId);
      const { ok, data } = await deleteUser(userId);
      if (ok && data.result === true) {
        setUsers(prev => prev.filter(u => u.userId !== userId));
        toast.success('User deleted successfully');
      } else toast.error('Failed to delete user');
    } catch { toast.error('Failed to delete user'); }
    finally  { setDeletingId(null); }
  };

  /* ── UPDATE ── */
  const openUpdate = (user) => {
    setUpdatingUser(user);
    setUpdateForm({
      fullName: getName(user),
      role:    user.role || '',
      email:   user.emailId || user.email || '',
      project: user.projectName || user.project || '',
    });
    setShowUpdateModal(true);
  };

  const handleUpdate = async () => {
    try {
      setUpdating(true);
      const { ok, data } = await updateUser({
        userId: updatingUser.userId,
        userName: updatingUser.userName,
        emailId: updateForm.email,
        fullName: updateForm.fullName,
        role: updateForm.role,
        projectName: updateForm.project,
        createdDate: updatingUser.createdDate || new Date().toISOString(),
        password: updatingUser.password || '',
        refreshToken: updatingUser.refreshToken || '',
        refreshTokenExpiryTime: updatingUser.refreshTokenExpiryTime || new Date().toISOString(),
      });
      if (ok && data.result === true) {
        setUsers(prev => prev.map(u =>
          u.userId === updatingUser.userId
            ? { ...u, fullName: updateForm.fullName, role: updateForm.role, emailId: updateForm.email, projectName: updateForm.project }
            : u
        ));
        setShowUpdateModal(false);
        setUpdatingUser(null);
        toast.success('User updated successfully');
      } else toast.error('Failed to update user');
    } catch { toast.error('Failed to update user'); }
    finally  { setUpdating(false); }
  };

  return (
    <div className="userlist-container">

      {/* ── Toolbar ── */}
      <div className="userlist-toolbar">
        <div className="userlist-search-container">
          <SearchBar
            searchTerm={searchTerm} onChange={setSearchTerm}
            onSearch={handleSearch} onClear={handleClear}
            dropdownItems={dropdownItems} showDropdown={showDropdown}
            onDropdownSelect={handleDropdownSelect} getLabel={getName}
            placeholder="Search by name..."
          />
        </div>
        <SortDropdown sortOrder={sortOrder} setSortOrder={setSortOrder} />
        <button onClick={() => navigate('/bus-vendors')} className="btn-primary">
          Get Bus Vendors
        </button>
      </div>

      {/* ── Table ── */}
      <DataTable
        columns={USER_COLUMNS}
        rows={pagedRows}
        emptyMessage="No users found"
        renderRow={(u, i) => (
          <tr key={u.userId || i}>
            <td>{getName(u)}</td>
            <td>{u.role || 'User'}</td>
            <td className="truncate">{u.emailId || u.email}</td>
            <td>{u.projectName || u.project || 'N/A'}</td>
            <td>
              <div className="action-group">
                <button onClick={() => openUpdate(u)} className="btn-table-edit">Update</button>
                <button
                  onClick={() => { setSelectedUserId(u.userId); setShowDeleteModal(true); }}
                  disabled={deletingId === u.userId}
                  className="btn-table-delete"
                >
                  {deletingId === u.userId ? 'Deleting…' : 'Delete'}
                </button>
              </div>
            </td>
          </tr>
        )}
      />

      {/* ── Pagination ── */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={sortedRows.length}
        itemsPerPage={ITEMS_PER_PAGE}
        onPageChange={setCurrentPage}
      />

      {/* ── Modals ── */}
      {showUpdateModal && (
        <UserUpdateModal
          form={updateForm}
          onChange={(key, val) => setUpdateForm(prev => ({ ...prev, [key]: val }))}
          onSubmit={handleUpdate}
          onClose={() => { setShowUpdateModal(false); setUpdatingUser(null); }}
          loading={updating}
        />
      )}
      {showDeleteModal && (
        <UserDeleteModal
          onConfirm={() => { handleDelete(selectedUserId); setShowDeleteModal(false); }}
          onClose={() => setShowDeleteModal(false)}
        />
      )}
    </div>
  );
};

export default UserList;
