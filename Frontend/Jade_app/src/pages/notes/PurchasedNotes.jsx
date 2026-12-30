import useFetch from '../../hooks/useFetch';
import NoteCard from '../../components/notes/NoteCard';
import Loader from '../../components/common/Loader';
import styles from './PurchasedNotes.module.css';

const PurchasedNotes = () => {
  const { data, loading, error } = useFetch('/notes/purchased');
  const notes = data?.notes || [];

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>📚 Purchased Notes</h1>
      <p className={styles.subtitle}>All your bought study materials — download anytime.</p>

      {loading ? <Loader text="Loading your notes..." /> :
       error ? <p className={styles.error}>⚠️ {error}</p> :
       notes.length === 0 ? (
         <div className={styles.empty}>
           <span>📭</span>
           <h3>No purchased notes yet</h3>
           <p>Browse our notes and get started!</p>
         </div>
       ) : (
         <div className={styles.grid}>
           {notes.map((note) => <NoteCard key={note._id} note={note} />)}
         </div>
       )}
    </div>
  );
};

export default PurchasedNotes;
