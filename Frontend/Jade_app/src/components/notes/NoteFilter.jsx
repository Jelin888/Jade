import { SUBJECTS, CLASSES, getSubjectsForClass } from '../../utils/constants';
import styles from './NoteFilter.module.css';

const NoteFilter = ({ filters, onChange }) => {
  const selectedClass = filters.class || '';
  const selectedSubject = filters.subject || '';

  // Get subjects relevant to the selected class (or all subjects if no class selected)
  const availableSubjects = getSubjectsForClass(selectedClass);

  const handleClassClick = (c) => {
    if (selectedClass === c) {
      // Unselect class
      onChange({ ...filters, class: '', subject: '' });
    } else {
      // Select new class
      const newClassSubjects = getSubjectsForClass(c);
      // Reset subject if current subject is not in the new class's subject list
      const updatedSubject = newClassSubjects.includes(selectedSubject) ? selectedSubject : '';
      onChange({ ...filters, class: c, subject: updatedSubject });
    }
  };

  const handleSubjectChange = (val) => {
    onChange({ ...filters, subject: val });
  };

  const handleTypeChange = (val) => {
    onChange({ ...filters, type: val });
  };

  const handleSearchChange = (val) => {
    onChange({ ...filters, search: val });
  };

  return (
    <div className={styles.wrapper}>
      <h3 className={styles.heading}>🔍 Filter Notes</h3>

      {/* Search */}
      <div className={styles.group}>
        <label className={styles.label}>Search</label>
        <input
          className={`form-input ${styles.input}`}
          type="text"
          placeholder="Search by title..."
          value={filters.search || ''}
          onChange={(e) => handleSearchChange(e.target.value)}
        />
      </div>

      {/* Class / Standard Selector */}
      <div className={styles.group}>
        <label className={styles.label}>Class / Standard</label>
        <div className={styles.pills}>
          {CLASSES.map((c) => (
            <button
              key={c}
              type="button"
              className={`${styles.pill} ${selectedClass === c ? styles.pillActive : ''}`}
              onClick={() => handleClassClick(c)}
            >
              {c.startsWith('BE') || c.startsWith('ME') ? c : `Class ${c}`}
            </button>
          ))}
        </div>
      </div>

      {/* Subject Selector (Dynamically filtered by selected Class) */}
      <div className={styles.group}>
        <label className={styles.label}>
          Subject {selectedClass ? `(For ${selectedClass.startsWith('BE') || selectedClass.startsWith('ME') ? selectedClass : 'Class ' + selectedClass})` : ''}
        </label>
        
        {/* Dropdown Select */}
        <select
          className={`form-input ${styles.input}`}
          value={selectedSubject}
          onChange={(e) => handleSubjectChange(e.target.value)}
        >
          <option value="">All Subjects</option>
          {availableSubjects.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>

        {/* Quick Subject Pills for Selected Class */}
        <div className={styles.pills} style={{ marginTop: '0.4rem' }}>
          <button
            type="button"
            className={`${styles.pill} ${selectedSubject === '' ? styles.pillActive : ''}`}
            onClick={() => handleSubjectChange('')}
          >
            All Subjects
          </button>
          {availableSubjects.map((s) => (
            <button
              key={s}
              type="button"
              className={`${styles.pill} ${selectedSubject === s ? styles.pillActive : ''}`}
              onClick={() => handleSubjectChange(selectedSubject === s ? '' : s)}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Access Type (Free / Paid) */}
      <div className={styles.group}>
        <label className={styles.label}>Type</label>
        <div className={styles.typeGroup}>
          {['', 'free', 'paid'].map((t) => (
            <button
              key={t}
              type="button"
              className={`${styles.typeBtn} ${filters.type === t ? styles.typeBtnActive : ''}`}
              onClick={() => handleTypeChange(t)}
            >
              {t === '' ? 'All' : t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Reset Filters */}
      <button className={styles.resetBtn} type="button" onClick={() => onChange({})}>
        Reset Filters
      </button>
    </div>
  );
};

export default NoteFilter;
