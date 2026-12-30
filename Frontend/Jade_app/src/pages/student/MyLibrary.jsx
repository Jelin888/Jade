import useFetch from '../../hooks/useFetch';
import NoteCard from '../../components/notes/NoteCard';
import Loader from '../../components/common/Loader';
import styles from './MyLibrary.module.css';

const MyLibrary = () => {
  const { data, loading } = useFetch('/student/library');
  const notes = data?.notes || [];

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>📚 My Library</h1>
      <p className={styles.subtitle}>All your purchased notes in one place.</p>
      {loading ? <Loader text="Loading library..." /> :
       notes.length === 0 ? (
         <div className={styles.empty}><span>📭</span><p>Your library is empty. Purchase notes to get started!</p></div>
       ) : (
         <div className={styles.grid}>
           {notes.map((n) => <NoteCard key={n._id} note={n} />)}
         </div>
       )}
    </div>
  );
};

export default MyLibrary;
