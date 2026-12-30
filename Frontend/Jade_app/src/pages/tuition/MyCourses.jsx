import { useState } from 'react';
import useFetch from '../../hooks/useFetch';
import CourseCard from '../../components/tuition/CourseCard';
import VideoPlayer from '../../components/tuition/VideoPlayer';
import Loader from '../../components/common/Loader';
import styles from './MyCourses.module.css';

const MyCourses = () => {
  const { data, loading } = useFetch('/courses/enrolled');
  const courses = data?.courses || [];
  const [activeCourse, setActiveCourse] = useState(null);
  const [activeVideo, setActiveVideo] = useState(null);

  const openCourse = (course) => {
    setActiveCourse(course);
    setActiveVideo(course.videos?.[0] || null);
  };

  if (loading) return <Loader text="Loading your courses..." />;

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>🎥 My Courses</h1>
      {activeCourse ? (
        <div className={styles.playerLayout}>
          <div className={styles.playerMain}>
            <button className={styles.backBtn} onClick={() => setActiveCourse(null)}>← Back to courses</button>
            <h2 className={styles.courseTitle}>{activeCourse.title}</h2>
            <VideoPlayer
              video={activeVideo}
              playlist={activeCourse.videos || []}
              onVideoChange={setActiveVideo}
            />
          </div>
        </div>
      ) : courses.length === 0 ? (
        <div className={styles.empty}><span>📭</span><p>You haven't enrolled in any courses yet.</p></div>
      ) : (
        <div className={styles.grid}>
          {courses.map((c) => (
            <div key={c._id} className={styles.courseItem} onClick={() => openCourse(c)}>
              <CourseCard course={c} />
              <button className={styles.watchBtn}>▶ Continue Watching</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyCourses;
