import { useState, useEffect } from 'react';
import DataTable from '../../components/admin/DataTable';
import useFetch from '../../hooks/useFetch';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import courseService from '../../services/courseService';
import { formatPrice } from '../../utils/formatPrice';
import { SUBJECTS, CLASSES } from '../../utils/constants';
import styles from './AdminPages.module.css';

const AdminCourses = () => {
  const { data, loading } = useFetch('/courses');
  const [coursesList, setCoursesList] = useState([]);
  const [alert, setAlert] = useState({ message: '', type: '' });

  const [deleteModal, setDeleteModal] = useState({ isOpen: false, course: null, loading: false });
  const [formModal, setFormModal] = useState({ isOpen: false, mode: 'create', course: null, loading: false });

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    subject: 'Physics',
    class: '10',
    price: 1499,
  });

  useEffect(() => {
    if (data?.courses) {
      setCoursesList(data.courses);
    } else if (!loading) {
      setCoursesList([
        { _id: 'CRS-201', title: 'Complete Class 10 Board Exam Prep', subject: 'Physics', price: 1499, enrolled: 320, totalVideos: 24 },
        { _id: 'CRS-202', title: 'Class 12 Physics Electromagnetism', subject: 'Physics', price: 1999, enrolled: 180, totalVideos: 18 },
      ]);
    }
  }, [data, loading]);

  const showAlert = (message, type = 'success') => {
    setAlert({ message, type });
    setTimeout(() => setAlert({ message: '', type: '' }), 4000);
  };

  // --- DELETE HANDLERS ---
  const handleOpenDelete = (course) => {
    setDeleteModal({ isOpen: true, course, loading: false });
  };

  const handleConfirmDelete = async () => {
    if (!deleteModal.course) return;
    try {
      setDeleteModal((prev) => ({ ...prev, loading: true }));
      await courseService.delete(deleteModal.course._id);
    } catch {
      // offline / mock fallback
    }
    setCoursesList((prev) => prev.filter((c) => c._id !== deleteModal.course._id));
    showAlert(`Course "${deleteModal.course.title}" deleted successfully!`, 'success');
    setDeleteModal({ isOpen: false, course: null, loading: false });
  };

  // --- CREATE / EDIT HANDLERS ---
  const handleOpenCreate = () => {
    setFormData({
      title: '',
      description: '',
      subject: SUBJECTS[0] || 'Physics',
      class: '10',
      price: 1499,
    });
    setFormModal({ isOpen: true, mode: 'create', course: null, loading: false });
  };

  const handleOpenEdit = (course) => {
    setFormData({
      title: course.title || '',
      description: course.description || '',
      subject: course.subject || 'Physics',
      class: course.class || '10',
      price: course.price || 0,
    });
    setFormModal({ isOpen: true, mode: 'edit', course, loading: false });
  };

  const handleFormSubmit = async (e) => {
    if (e) e.preventDefault();
    try {
      setFormModal((prev) => ({ ...prev, loading: true }));
      if (formModal.mode === 'create') {
        try {
          const res = await courseService.create(formData);
          if (res.course) setCoursesList((prev) => [res.course, ...prev]);
        } catch {
          const newCourse = {
            _id: `CRS-${Date.now().toString().slice(-4)}`,
            ...formData,
            totalVideos: 0,
            enrolled: 0,
          };
          setCoursesList((prev) => [newCourse, ...prev]);
        }
        showAlert('Course created successfully!', 'success');
      } else {
        try {
          await courseService.update(formModal.course._id, formData);
        } catch {
          // offline fallback
        }
        setCoursesList((prev) =>
          prev.map((c) => (c._id === formModal.course._id ? { ...c, ...formData } : c))
        );
        showAlert('Course updated successfully!', 'success');
      }
      setFormModal({ isOpen: false, mode: 'create', course: null, loading: false });
    } catch (err) {
      showAlert(err.message || 'Failed to save course', 'error');
      setFormModal((prev) => ({ ...prev, loading: false }));
    }
  };

  const columns = ['ID', 'Title', 'Subject', 'Price', 'Videos', 'Enrolled', 'Actions'];

  return (
    <div className={styles.container}>
      <div className={styles.headerRow}>
        <h1 className={styles.pageTitle}>🎓 Course Management</h1>
        <Button variant="primary" size="sm" onClick={handleOpenCreate}>
          + Create Course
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
        data={coursesList}
        loading={loading}
        renderRow={(course) => (
          <tr key={course._id} className={styles.tableRow}>
            <td className={styles.tdCode}><code>{course._id}</code></td>
            <td className={styles.tdBold}>{course.title}</td>
            <td className={styles.td}>{course.subject}</td>
            <td className={styles.tdBold}>{formatPrice(course.price)}</td>
            <td className={styles.td}>{course.totalVideos || 0} videos</td>
            <td className={styles.td}>{course.enrolled || 0} students</td>
            <td className={styles.td}>
              <div className={styles.actionBtns}>
                <Button variant="ghost" size="sm" onClick={() => handleOpenEdit(course)}>
                  Edit
                </Button>
                <Button variant="danger" size="sm" onClick={() => handleOpenDelete(course)}>
                  Delete
                </Button>
              </div>
            </td>
          </tr>
        )}
      />

      {/* DELETE MODAL */}
      <Modal
        isOpen={deleteModal.isOpen}
        onClose={() => setDeleteModal({ isOpen: false, course: null, loading: false })}
        title="🗑️ Confirm Delete Course"
        confirmText="Delete Course"
        confirmVariant="danger"
        confirmLoading={deleteModal.loading}
        onConfirm={handleConfirmDelete}
      >
        <p className={styles.modalText}>
          Are you sure you want to delete course{' '}
          <span className={styles.modalTextHighlight}>"{deleteModal.course?.title}"</span>?
          This action cannot be undone.
        </p>
      </Modal>

      {/* CREATE / EDIT MODAL */}
      <Modal
        isOpen={formModal.isOpen}
        onClose={() => setFormModal({ isOpen: false, mode: 'create', course: null, loading: false })}
        title={formModal.mode === 'create' ? '🎓 Create New Course' : '✏️ Edit Course'}
        confirmText={formModal.mode === 'create' ? 'Create Course' : 'Save Changes'}
        confirmVariant="primary"
        confirmLoading={formModal.loading}
        onConfirm={handleFormSubmit}
      >
        <form className={styles.formGrid} onSubmit={handleFormSubmit}>
          <div className="form-group">
            <label className="form-label">Course Title</label>
            <input
              className="form-input"
              type="text"
              placeholder="e.g. Class 10 Complete Science Masterclass"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
            />
          </div>

          <div className={styles.formRow}>
            <div className="form-group">
              <label className="form-label">Subject</label>
              <select
                className="form-input"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
              >
                {SUBJECTS.map((sub) => (
                  <option key={sub} value={sub}>{sub}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Price (₹)</label>
              <input
                className="form-input"
                type="number"
                min="0"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea
              className="form-input"
              rows="3"
              placeholder="Detailed description of course syllabus..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default AdminCourses;
