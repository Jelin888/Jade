import CourseCard from '../../components/tuition/CourseCard';
import Loader from '../../components/common/Loader';
import useFetch from '../../hooks/useFetch';
import { useState } from 'react';
import styles from './Tuition.module.css';

const Tuition = () => {
  const [search, setSearch] = useState('');
  const { data, loading, error } = useFetch('/courses');
  const courses = (data?.courses || []).filter((c) =>
    c.title?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className="container">
          <span className="section-label">Video Courses</span>
          <h1 className={styles.title}>Learn from <span className="text-gradient">Expert Teachers</span></h1>
          <p className={styles.desc}>HD video tuition for Class 6–12. Learn at your pace, from anywhere.</p>
          <input
            className={`form-input ${styles.search}`}
            placeholder="🔍  Search courses..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>
      <div className="container">
        {loading ? <Loader text="Loading courses..." /> :
         error   ? <p style={{ color: 'var(--accent)' }}>⚠️ {error}</p> :
         courses.length === 0 ? (
           <div className={styles.empty}><span>📭</span><p>No courses match your search.</p></div>
         ) : (
           <div className={styles.grid}>
             {courses.map((c) => <CourseCard key={c._id} course={c} />)}
           </div>
         )}
      </div>
    </div>
  );
};

export default Tuition;
