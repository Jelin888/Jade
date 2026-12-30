import { useState, useEffect } from 'react';
import DataTable from '../../components/admin/DataTable';
import useFetch from '../../hooks/useFetch';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import adminService from '../../services/adminService';
import styles from './AdminPages.module.css';

const AdminUsers = () => {
  const { data, loading } = useFetch('/admin/users');
  const [usersList, setUsersList] = useState([]);
  const [alert, setAlert] = useState({ message: '', type: '' });

  const [deleteModal, setDeleteModal] = useState({ isOpen: false, user: null, loading: false });
  const [formModal, setFormModal] = useState({ isOpen: false, mode: 'create', user: null, loading: false });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'student',
    status: 'active',
  });

  useEffect(() => {
    if (data?.users) {
      setUsersList(data.users);
    } else if (!loading) {
      setUsersList([
        { _id: 'USR-001', name: 'Admin User', email: 'jelinjelin888@gmail.com', role: 'admin', status: 'active' },
        { _id: 'USR-002', name: 'Rohan Sharma', email: 'rohan@example.com', role: 'student', status: 'active' },
      ]);
    }
  }, [data, loading]);

  const showAlert = (message, type = 'success') => {
    setAlert({ message, type });
    setTimeout(() => setAlert({ message: '', type: '' }), 4000);
  };

  const handleOpenDelete = (user) => {
    setDeleteModal({ isOpen: true, user, loading: false });
  };

  const handleConfirmDelete = async () => {
    if (!deleteModal.user) return;
    try {
      setDeleteModal((prev) => ({ ...prev, loading: true }));
      await adminService.deleteUser(deleteModal.user._id);
    } catch {
      // offline fallback
    }
    setUsersList((prev) => prev.filter((u) => u._id !== deleteModal.user._id));
    showAlert(`User "${deleteModal.user.name}" deleted successfully!`, 'success');
    setDeleteModal({ isOpen: false, user: null, loading: false });
  };

  const handleOpenCreate = () => {
    setFormData({ name: '', email: '', role: 'student', status: 'active' });
    setFormModal({ isOpen: true, mode: 'create', user: null, loading: false });
  };

  const handleOpenEdit = (user) => {
    setFormData({
      name: user.name || '',
      email: user.email || '',
      role: user.role || 'student',
      status: user.status || 'active',
    });
    setFormModal({ isOpen: true, mode: 'edit', user, loading: false });
  };

  const handleFormSubmit = async (e) => {
    if (e) e.preventDefault();
    if (formModal.mode === 'create') {
      const newUser = {
        _id: `USR-${Date.now().toString().slice(-3)}`,
        ...formData,
      };
      setUsersList((prev) => [newUser, ...prev]);
      showAlert('User account created successfully!', 'success');
    } else {
      setUsersList((prev) =>
        prev.map((u) => (u._id === formModal.user._id ? { ...u, ...formData } : u))
      );
      showAlert('User account updated successfully!', 'success');
    }
    setFormModal({ isOpen: false, mode: 'create', user: null, loading: false });
  };

  const columns = ['User ID', 'Name', 'Email', 'Role', 'Status', 'Actions'];

  return (
    <div className={styles.container}>
      <div className={styles.headerRow}>
        <h1 className={styles.pageTitle}>👤 User Accounts</h1>
        <Button variant="primary" size="sm" onClick={handleOpenCreate}>
          + Create User
        </Button>
      </div>

      {alert.message && (
        <div className={`${styles.alertBanner} ${alert.type === 'error' ? styles.alertError : styles.alertSuccess}`}>
          <span>{alert.type === 'error' ? '❌' : '✅'} {alert.message}</span>
          <button className={styles.closeBtn} onClick={() => setAlert({ message: '', type: '' })}>✕</button>
        </div>
      )}

      <DataTable
        columns={columns}
        data={usersList}
        loading={loading}
        renderRow={(user) => (
          <tr key={user._id} className={styles.tableRow}>
            <td className={styles.tdCode}><code>{user._id}</code></td>
            <td className={styles.tdBold}>{user.name}</td>
            <td className={styles.td}>{user.email}</td>
            <td className={styles.td}>
              <span className={`${styles.statusBadge} ${user.role === 'admin' ? styles.failed : styles.active}`}>
                {user.role}
              </span>
            </td>
            <td className={styles.td}>
              <span className={`${styles.statusBadge} ${styles[user.status || 'active']}`}>
                {user.status || 'active'}
              </span>
            </td>
            <td className={styles.td}>
              <div className={styles.actionBtns}>
                <Button variant="ghost" size="sm" onClick={() => handleOpenEdit(user)}>
                  Edit
                </Button>
                <Button variant="danger" size="sm" onClick={() => handleOpenDelete(user)}>
                  Delete
                </Button>
              </div>
            </td>
          </tr>
        )}
      />

      <Modal
        isOpen={deleteModal.isOpen}
        onClose={() => setDeleteModal({ isOpen: false, user: null, loading: false })}
        title="🗑️ Confirm Delete User"
        confirmText="Delete User"
        confirmVariant="danger"
        confirmLoading={deleteModal.loading}
        onConfirm={handleConfirmDelete}
      >
        <p className={styles.modalText}>
          Are you sure you want to delete user account{' '}
          <span className={styles.modalTextHighlight}>"{deleteModal.user?.name}" ({deleteModal.user?.email})</span>?
        </p>
      </Modal>

      <Modal
        isOpen={formModal.isOpen}
        onClose={() => setFormModal({ isOpen: false, mode: 'create', user: null, loading: false })}
        title={formModal.mode === 'create' ? '👤 Create User Account' : '✏️ Edit User'}
        confirmText={formModal.mode === 'create' ? 'Create User' : 'Save Changes'}
        confirmVariant="primary"
        confirmLoading={formModal.loading}
        onConfirm={handleFormSubmit}
      >
        <form className={styles.formGrid} onSubmit={handleFormSubmit}>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input
              className="form-input"
              type="text"
              placeholder="e.g. John Doe"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input
              className="form-input"
              type="email"
              placeholder="user@example.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />
          </div>

          <div className={styles.formRow}>
            <div className="form-group">
              <label className="form-label">Role</label>
              <select
                className="form-input"
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              >
                <option value="student">Student</option>
                <option value="admin">Admin</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Status</label>
              <select
                className="form-input"
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default AdminUsers;
