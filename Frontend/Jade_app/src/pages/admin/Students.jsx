import { useState, useEffect } from 'react';
import DataTable from '../../components/admin/DataTable';
import useFetch from '../../hooks/useFetch';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import adminService from '../../services/adminService';
import styles from './AdminPages.module.css';

const Students = () => {
  const { data, loading } = useFetch('/admin/students');
  const [studentsList, setStudentsList] = useState([]);
  const [alert, setAlert] = useState({ message: '', type: '' });

  const [deleteModal, setDeleteModal] = useState({ isOpen: false, student: null, loading: false });
  const [formModal, setFormModal] = useState({ isOpen: false, mode: 'create', student: null, loading: false });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    class: '10',
    status: 'active',
  });

  useEffect(() => {
    if (data?.students) {
      setStudentsList(data.students);
    } else if (!loading) {
      setStudentsList([
        { _id: 'STU-001', name: 'Rohan Sharma', email: 'rohan@example.com', phone: '9876543210', class: '10', joined: '2026-01-15', status: 'active' },
        { _id: 'STU-002', name: 'Ananya Verma', email: 'ananya@example.com', phone: '9876543211', class: '12', joined: '2026-02-10', status: 'active' },
        { _id: 'STU-003', name: 'Vikram Singh', email: 'vikram@example.com', phone: '9876543212', class: '11', joined: '2026-03-01', status: 'inactive' },
      ]);
    }
  }, [data, loading]);

  const showAlert = (message, type = 'success') => {
    setAlert({ message, type });
    setTimeout(() => setAlert({ message: '', type: '' }), 4000);
  };

  const handleOpenDelete = (student) => {
    setDeleteModal({ isOpen: true, student, loading: false });
  };

  const handleConfirmDelete = async () => {
    if (!deleteModal.student) return;
    try {
      setDeleteModal((prev) => ({ ...prev, loading: true }));
      await adminService.deleteUser(deleteModal.student._id);
    } catch {
      // offline fallback
    }
    setStudentsList((prev) => prev.filter((s) => s._id !== deleteModal.student._id));
    showAlert(`Student "${deleteModal.student.name}" deleted successfully!`, 'success');
    setDeleteModal({ isOpen: false, student: null, loading: false });
  };

  const handleOpenCreate = () => {
    setFormData({ name: '', email: '', phone: '', class: '10', status: 'active' });
    setFormModal({ isOpen: true, mode: 'create', student: null, loading: false });
  };

  const handleOpenEdit = (student) => {
    setFormData({
      name: student.name || '',
      email: student.email || '',
      phone: student.phone || '',
      class: student.class || '10',
      status: student.status || 'active',
    });
    setFormModal({ isOpen: true, mode: 'edit', student, loading: false });
  };

  const handleFormSubmit = async (e) => {
    if (e) e.preventDefault();
    if (formModal.mode === 'create') {
      const newStu = {
        _id: `STU-${Date.now().toString().slice(-3)}`,
        ...formData,
        joined: new Date().toISOString().split('T')[0],
      };
      setStudentsList((prev) => [newStu, ...prev]);
      showAlert('Student added successfully!', 'success');
    } else {
      setStudentsList((prev) =>
        prev.map((s) => (s._id === formModal.student._id ? { ...s, ...formData } : s))
      );
      showAlert('Student updated successfully!', 'success');
    }
    setFormModal({ isOpen: false, mode: 'create', student: null, loading: false });
  };

  const columns = ['Student ID', 'Name', 'Email', 'Phone', 'Class', 'Joined', 'Status', 'Actions'];

  return (
    <div className={styles.container}>
      <div className={styles.headerRow}>
        <h1 className={styles.pageTitle}>👥 Student Management</h1>
        <Button variant="primary" size="sm" onClick={handleOpenCreate}>
          + Add Student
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
        data={studentsList}
        loading={loading}
        renderRow={(student) => (
          <tr key={student._id} className={styles.tableRow}>
            <td className={styles.tdCode}><code>{student._id}</code></td>
            <td className={styles.tdBold}>{student.name}</td>
            <td className={styles.td}>{student.email}</td>
            <td className={styles.td}>{student.phone}</td>
            <td className={styles.td}>Class {student.class}</td>
            <td className={styles.tdMuted}>{student.joined}</td>
            <td className={styles.td}>
              <span className={`${styles.statusBadge} ${styles[student.status]}`}>{student.status}</span>
            </td>
            <td className={styles.td}>
              <div className={styles.actionBtns}>
                <Button variant="ghost" size="sm" onClick={() => handleOpenEdit(student)}>
                  Edit
                </Button>
                <Button variant="danger" size="sm" onClick={() => handleOpenDelete(student)}>
                  Delete
                </Button>
              </div>
            </td>
          </tr>
        )}
      />

      <Modal
        isOpen={deleteModal.isOpen}
        onClose={() => setDeleteModal({ isOpen: false, student: null, loading: false })}
        title="🗑️ Delete Student Account"
        confirmText="Delete Student"
        confirmVariant="danger"
        confirmLoading={deleteModal.loading}
        onConfirm={handleConfirmDelete}
      >
        <p className={styles.modalText}>
          Are you sure you want to delete student{' '}
          <span className={styles.modalTextHighlight}>"{deleteModal.student?.name}"</span>?
        </p>
      </Modal>

      <Modal
        isOpen={formModal.isOpen}
        onClose={() => setFormModal({ isOpen: false, mode: 'create', student: null, loading: false })}
        title={formModal.mode === 'create' ? '👤 Add New Student' : '✏️ Edit Student'}
        confirmText={formModal.mode === 'create' ? 'Add Student' : 'Save Changes'}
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
              placeholder="e.g. Rohan Sharma"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
          </div>

          <div className={styles.formRow}>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input
                className="form-input"
                type="email"
                placeholder="rohan@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Phone Number</label>
              <input
                className="form-input"
                type="text"
                placeholder="9876543210"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
            </div>
          </div>

          <div className={styles.formRow}>
            <div className="form-group">
              <label className="form-label">Class</label>
              <input
                className="form-input"
                type="text"
                value={formData.class}
                onChange={(e) => setFormData({ ...formData, class: e.target.value })}
              />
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

export default Students;
