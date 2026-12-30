import { useState } from 'react';
import NoteCard from '../../components/notes/NoteCard';
import NoteFilter from '../../components/notes/NoteFilter';
import Loader from '../../components/common/Loader';
import useFetch from '../../hooks/useFetch';
import styles from './Notes.module.css';

// Fallback notes shown when backend is offline
const FALLBACK_NOTES = [
  {
    _id: 'note-f1',
    title: 'Class 10 Physics: Electricity & Magnetism',
    subject: 'Physics',
    class: '10',
    price: 299,
    type: 'paid',
    downloads: 12,
    description: 'Complete notes covering electricity, circuits, and magnetism for Class 10 board exams.',
  },
  {
    _id: 'note-f2',
    title: 'Class 12 Mathematics: Calculus Formulas & Shortcuts',
    subject: 'Mathematics',
    class: '12',
    price: 399,
    type: 'paid',
    downloads: 34,
    description: 'Comprehensive calculus notes with quick formulas and solved examples for Class 12.',
  },
  {
    _id: 'note-f3',
    title: 'Class 11 Chemistry: Organic Reaction Mechanisms',
    subject: 'Chemistry',
    class: '11',
    price: 0,
    type: 'free',
    downloads: 89,
    description: 'Free quick-guide on organic chemistry reaction mechanisms for Class 11 students.',
  },
  {
    _id: 'note-f4',
    title: 'Class 9 Biology: Cell — Unit of Life & Tissues',
    subject: 'Biology',
    class: '9',
    price: 149,
    type: 'paid',
    downloads: 21,
    description: 'Detailed notes on cell biology and tissue types, aligned with CBSE/State board syllabus.',
  },
  {
    _id: 'note-f5',
    title: 'Class 8 Mathematics: Algebra & Linear Equations',
    subject: 'Mathematics',
    class: '8',
    price: 0,
    type: 'free',
    downloads: 56,
    description: 'Free algebra notes covering linear equations and fundamentals for Class 8.',
  },
  {
    _id: 'note-f6',
    title: 'BE Sem 3: Data Structures Complete Notes',
    subject: 'Data Structures',
    class: 'BE Sem 3',
    price: 499,
    type: 'paid',
    downloads: 17,
    description: 'Anna University BE Semester 3 — full Data Structures notes with examples & PYQs.',
  },
];

const Notes = () => {
  const [filters, setFilters] = useState({});
  const { data, loading, error } = useFetch('/notes', { params: filters });

  // Use backend data if available, otherwise show fallback
  const allNotes = data?.notes?.length > 0 ? data.notes : (!loading ? FALLBACK_NOTES : []);

  // Apply client-side filter on fallback data (backend filters when online)
  const notes = data?.notes?.length > 0
    ? allNotes
    : allNotes.filter((n) => {
        if (filters.class && n.class !== filters.class) return false;
        if (filters.subject && n.subject !== filters.subject) return false;
        if (filters.type && n.type !== filters.type) return false;
        if (filters.search && !n.title.toLowerCase().includes(filters.search.toLowerCase())) return false;
        return true;
      });

  return (
    <div className={styles.page}>
      {/* Page Header */}
      <div className={styles.pageHeader}>
        <div className="container">
          <span className="section-label">Study Materials</span>
          <h1 className={styles.title}>Explore <span className="text-gradient">Study Notes</span></h1>
          <p className={styles.desc}>Premium, curriculum-aligned notes for Class 6–12 & Engineering. Download instantly after purchase.</p>
        </div>
      </div>

      {/* Content */}
      <div className="container">
        <div className={styles.layout}>
          {/* Sidebar Filter */}
          <aside className={styles.sidebar}>
            <NoteFilter filters={filters} onChange={setFilters} />
          </aside>

          {/* Notes Grid */}
          <div className={styles.main}>
            {loading ? (
              <Loader text="Loading notes..." />
            ) : error ? (
              <>
                <div className={styles.offlineNotice}>
                  ⚠️ Backend is offline. Showing sample notes preview.
                </div>
                {FALLBACK_NOTES.length > 0 && (
                  <>
                    <p className={styles.resultCount}>{FALLBACK_NOTES.length} sample notes</p>
                    <div className={styles.grid}>
                      {FALLBACK_NOTES.map((note) => (
                        <NoteCard key={note._id} note={note} />
                      ))}
                    </div>
                  </>
                )}
              </>
            ) : notes.length === 0 ? (
              <div className={styles.emptyState}>
                <span>📭</span>
                <h3>No notes found</h3>
                <p>Try adjusting your filters or search terms.</p>
              </div>
            ) : (
              <>
                <p className={styles.resultCount}>{notes.length} notes found</p>
                <div className={styles.grid}>
                  {notes.map((note) => <NoteCard key={note._id} note={note} />)}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Notes;
