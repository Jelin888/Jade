import { useParams, useNavigate } from 'react';
import { useState } from 'react';
import useFetch from '../../hooks/useFetch';
import CourseDetailsComponent from '../../components/tuition/CourseDetails';
import Loader from '../../components/common/Loader';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import api from '../../services/api';

const CourseDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addToCart } = useCart();
  const { data, loading, error } = useFetch(`/courses/${id}`);
  const [enrolling, setEnrolling] = useState(false);
  const course = data?.course;

  const handleEnroll = async () => {
    if (!user) {
      navigate('/auth/login');
      return;
    }

    try {
      setEnrolling(true);
      if (course.type === 'free' || course.price === 0) {
        await api.post('/orders', {
          itemType: 'course',
          item: course._id,
          itemName: course.title,
          amount: 0,
        });
        alert('🎉 Enrolled successfully in ' + course.title);
        navigate('/tuition/my-courses');
      } else {
        addToCart({ ...course, type: 'course' });
        navigate('/cart');
      }
    } catch {
      alert('Enrollment failed. Please try again.');
    } finally {
      setEnrolling(false);
    }
  };

  if (loading) return <Loader fullScreen />;
  if (error || !course) return <div style={{ padding: '8rem 2rem', textAlign: 'center', color: 'var(--text-muted)' }}>⚠️ Course not found.</div>;

  return (
    <div style={{ padding: '7rem 0 4rem' }}>
      <div className="container">
        <CourseDetailsComponent course={course} onEnroll={handleEnroll} enrolling={enrolling} />
      </div>
    </div>
  );
};

export default CourseDetails;
