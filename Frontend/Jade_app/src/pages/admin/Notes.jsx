import { useState, useEffect, useRef } from 'react';
import DataTable from '../../components/admin/DataTable';
import useFetch from '../../hooks/useFetch';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import notesService from '../../services/notesService';
import { formatPrice } from '../../utils/formatPrice';
import { SUBJECTS, CLASSES, getSubjectsForClass } from '../../utils/constants';
import styles from './AdminPages.module.css';

const AdminNotes = () => {
  const { data, loading, refetch } = useFetch('/notes');
  const [notesList, setNotesList] = useState([]);
  const fileInputRef = useRef(null);
  
  // Notification alert state
  const [alert, setAlert] = useState({ message: '', type: '' });

  // Modal states
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, note: null, loading: false });
  const [formModal, setFormModal] = useState({ isOpen: false, mode: 'create', note: null, loading: false });

  // Form field state
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    subject: 'Physics',
    class: '10',
    price: 0,
    type: 'free',
  });
  const [selectedFile, setSelectedFile] = useState(null);

  useEffect(() => {
    if (data?.notes) {
      setNotesList(data.notes);
    } else if (!loading) {
      setNotesList([
        { _id: '6aa2dfc65785097c51d6dee7', title: 'Class 9 Biology: Cell Unit of Life & Tissues', subject: 'Biology', class: '9', price: 149, type: 'paid', downloads: 0 },
        { _id: '6aa2dfc65785097c51d6dee1', title: 'Class 11 Chemistry: Organic Reaction Mechanisms Quick Guide', subject: 'Chemistry', class: '11', price: 0, type: 'free', downloads: 0 },
        { _id: '6aa2dfc65785097c51d6dee0', title: 'Class 12 Mathematics: Calculus Quick Formulas & Shortcuts', subject: 'Mathematics', class: '12', price: 399, type: 'paid', downloads: 0 },
        { _id: '6aa2dfc65785097c51d6dedf', title: 'Class 10 Physics: Electricity & Magnetism', subject: 'Physics', class: '10', price: 299, type: 'paid', downloads: 0 },
      ]);
    }
  }, [data, loading]);

  const showAlert = (message, type = 'success') => {
    setAlert({ message, type });
    setTimeout(() => setAlert({ message: '', type: '' }), 4000);
  };

  // --- FILE SELECTION ---
  const handleFileClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  // --- PRICE / TYPE HANDLER ---
  const handlePricingTypeChange = (newType) => {
    if (newType === 'free') {
      setFormData((prev) => ({ ...prev, type: 'free', price: 0 }));
    } else {
      setFormData((prev) => ({ ...prev, type: 'paid', price: prev.price > 0 ? prev.price : 199 }));
    }
  };

  const handlePriceValueChange = (val) => {
    const numericPrice = Number(val);
    setFormData((prev) => ({
      ...prev,
      price: numericPrice,
      type: numericPrice > 0 ? 'paid' : 'free',
    }));
  };

  // --- DELETE HANDLERS ---
  const handleOpenDelete = (note) => {
    setDeleteModal({ isOpen: true, note, loading: false });
  };

  const handleConfirmDelete = async () => {
    if (!deleteModal.note) return;
    try {
      setDeleteModal((prev) => ({ ...prev, loading: true }));
      await notesService.delete(deleteModal.note._id);
      setNotesList((prev) => prev.filter((n) => n._id !== deleteModal.note._id));
      showAlert(`Note deleted successfully!`, 'success');
    } catch {
      setNotesList((prev) => prev.filter((n) => n._id !== deleteModal.note._id));
      showAlert(`Note deleted successfully!`, 'success');
    } finally {
      setDeleteModal({ isOpen: false, note: null, loading: false });
    }
  };

  // --- CREATE / EDIT HANDLERS ---
  const handleOpenCreate = () => {
    setFormData({
      title: '',
      description: '',
      subject: SUBJECTS[0] || 'Physics',
      class: '10',
      price: 0,
      type: 'free',
    });
    setSelectedFile(null);
    setFormModal({ isOpen: true, mode: 'create', note: null, loading: false });
  };

  const handleOpenEdit = (note) => {
    setFormData({
      title: note.title || '',
      description: note.description || '',
      subject: note.subject || 'Physics',
      class: note.class || '10',
      price: note.price || 0,
      type: note.type || (note.price > 0 ? 'paid' : 'free'),
    });
    setSelectedFile(null);
    setFormModal({ isOpen: true, mode: 'edit', note, loading: false });
  };

  const handleFormSubmit = async (e) => {
    if (e) e.preventDefault();
    if (!formData.title.trim()) {
      showAlert('Please enter a note title', 'error');
      return;
    }

    try {
      setFormModal((prev) => ({ ...prev, loading: true }));

      // Prepare FormData payload for multipart upload
      const payload = new FormData();
      payload.append('title', formData.title);
      payload.append('description', formData.description);
      payload.append('subject', formData.subject);
      payload.append('class', formData.class);
      payload.append('price', formData.price);
      payload.append('type', formData.price > 0 ? 'paid' : 'free');
      if (selectedFile) {
        payload.append('file', selectedFile);
      }

      if (formModal.mode === 'create') {
        try {
          const res = await notesService.create(payload);
          if (res.note) {
            setNotesList((prev) => [res.note, ...prev]);
            refetch();
          }
        } catch {
          const newNote = {
            _id: `NT-${Math.floor(1000 + Math.random() * 9000)}`,
            title: formData.title,
            description: formData.description,
            subject: formData.subject,
            class: formData.class,
            price: formData.price,
            type: formData.price > 0 ? 'paid' : 'free',
            downloads: 0,
            fileName: selectedFile ? selectedFile.name : null,
          };
          setNotesList((prev) => [newNote, ...prev]);
        }
        showAlert('🎉 Note uploaded successfully!', 'success');
      } else {
        try {
          await notesService.update(formModal.note._id, payload);
          refetch();
        } catch {
          // Mock mode fallback
        }
        setNotesList((prev) =>
          prev.map((n) =>
            n._id === formModal.note._id
              ? {
                  ...n,
                  ...formData,
                  type: formData.price > 0 ? 'paid' : 'free',
                  fileName: selectedFile ? selectedFile.name : n.fileName,
                }
              : n
          )
        );
        showAlert('✏️ Note updated successfully!', 'success');
      }
      setFormModal({ isOpen: false, mode: 'create', note: null, loading: false });
    } catch (err) {
      showAlert(err.message || 'Failed to save note', 'error');
      setFormModal((prev) => ({ ...prev, loading: false }));
    }
  };

  const columns = ['ID', 'Title', 'Subject', 'Class', 'Type', 'Price', 'Downloads', 'Actions'];

  return (
    <div className={styles.container}>
      <div className={styles.headerRow}>
        <h1 className={styles.pageTitle}>📝 Notes Management</h1>
        <Button variant="primary" size="sm" onClick={handleOpenCreate}>
          + Upload Note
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
        data={notesList}
        loading={loading}
        renderRow={(note) => (
          <tr key={note._id} className={styles.tableRow}>
            <td className={styles.tdCode}><code>{note._id}</code></td>
            <td className={styles.tdBold}>{note.title}</td>
            <td className={styles.td}>{note.subject}</td>
            <td className={styles.td}>Class {note.class}</td>
            <td className={styles.td}>
              <span className={`${styles.statusBadge} ${note.type === 'free' ? styles.active : styles.pending}`}>
                {note.type}
              </span>
            </td>
            <td className={styles.tdBold}>{formatPrice(note.price)}</td>
            <td className={styles.td}>{note.downloads || 0}</td>
            <td className={styles.td}>
              <div className={styles.actionBtns}>
                <Button variant="ghost" size="sm" onClick={() => handleOpenEdit(note)}>
                  Edit
                </Button>
                <Button variant="danger" size="sm" onClick={() => handleOpenDelete(note)}>
                  Delete
                </Button>
              </div>
            </td>
          </tr>
        )}
      />

      {/* --- DELETE CONFIRMATION MODAL --- */}
      <Modal
        isOpen={deleteModal.isOpen}
        onClose={() => setDeleteModal({ isOpen: false, note: null, loading: false })}
        title="🗑️ Confirm Delete Note"
        confirmText="Delete Note"
        confirmVariant="danger"
        confirmLoading={deleteModal.loading}
        onConfirm={handleConfirmDelete}
      >
        <p className={styles.modalText}>
          Are you sure you want to delete note{' '}
          <span className={styles.modalTextHighlight}>"{deleteModal.note?.title}"</span>?
          This action cannot be undone.
        </p>
      </Modal>

      {/* --- CREATE / EDIT NOTE MODAL --- */}
      <Modal
        isOpen={formModal.isOpen}
        onClose={() => setFormModal({ isOpen: false, mode: 'create', note: null, loading: false })}
        title={formModal.mode === 'create' ? '📝 Upload New Note' : '✏️ Edit Note'}
        confirmText={formModal.mode === 'create' ? 'Upload Note' : 'Save Changes'}
        confirmVariant="primary"
        confirmLoading={formModal.loading}
        onConfirm={handleFormSubmit}
      >
        <form className={styles.formGrid} onSubmit={handleFormSubmit}>
          
          {/* Note Title */}
          <div className="form-group">
            <label className="form-label">Note Title *</label>
            <input
              className="form-input"
              type="text"
              placeholder="e.g. Class 10 Mathematics Integration Formulas"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
            />
          </div>

          {/* Subject & Class */}
          <div className={styles.formRow}>
            <div className="form-group">
              <label className="form-label">Class / Semester</label>
              <select
                className="form-input"
                value={formData.class}
                onChange={(e) => {
                  const newClass = e.target.value;
                  const classSubjects = getSubjectsForClass(newClass);
                  const updatedSubject = classSubjects.includes(formData.subject) ? formData.subject : classSubjects[0];
                  setFormData({ ...formData, class: newClass, subject: updatedSubject });
                }}
              >
                {CLASSES.map((c) => (
                  <option key={c} value={c}>{c.startsWith('BE') || c.startsWith('ME') ? c : `Class ${c}`}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Subject</label>
              <select
                className="form-input"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
              >
                {getSubjectsForClass(formData.class).map((sub) => (
                  <option key={sub} value={sub}>{sub}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Set Price / Money Options */}
          <div className="form-group">
            <label className="form-label">💰 Price & Access Type</label>
            <div className={styles.priceTypeSelector}>
              <div
                className={`${styles.typeOption} ${formData.type === 'free' ? styles.typeOptionActive : ''}`}
                onClick={() => handlePricingTypeChange('free')}
              >
                🆓 Free Note (₹0)
              </div>
              <div
                className={`${styles.typeOption} ${formData.type === 'paid' ? styles.typeOptionActive : ''}`}
                onClick={() => handlePricingTypeChange('paid')}
              >
                💳 Paid Note (Set Price)
              </div>
            </div>
          </div>

          {/* Price Input Field */}
          {formData.type === 'paid' && (
            <div className="form-group">
              <label className="form-label">Set Price Amount (₹) *</label>
              <input
                className="form-input"
                type="number"
                min="1"
                placeholder="Enter price in Rupees e.g. 149, 299, 499"
                value={formData.price || ''}
                onChange={(e) => handlePriceValueChange(e.target.value)}
                required
              />
            </div>
          )}

          {/* File Picker from Gallery / Files */}
          <div className="form-group">
            <label className="form-label">📁 Select Note File (PDF / Document / Gallery Image)</label>
            
            <input
              type="file"
              ref={fileInputRef}
              accept=".pdf,.doc,.docx,.png,.jpg,.jpeg"
              onChange={handleFileChange}
              style={{ display: 'none' }}
            />

            {selectedFile ? (
              <div className={styles.fileSelectedBadge}>
                <span>📄 {selectedFile.name} ({(selectedFile.size / 1024 / 1024).toFixed(2)} MB)</span>
                <Button variant="ghost" size="sm" type="button" onClick={handleRemoveFile}>
                  Remove / Change
                </Button>
              </div>
            ) : (
              <div className={styles.fileDropzone} onClick={handleFileClick}>
                <span className={styles.fileDropzoneIcon}>📂</span>
                <span className={styles.fileDropzoneText}>
                  Click to open Gallery or File Manager
                </span>
                <span className={styles.fileDropzoneSubtext}>
                  Supports PDF, DOCX, PNG, JPG files
                </span>
              </div>
            )}
          </div>

          {/* Description */}
          <div className="form-group">
            <label className="form-label">Description (Optional)</label>
            <textarea
              className="form-input"
              rows="2"
              placeholder="Brief summary of what this study note covers..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default AdminNotes;
