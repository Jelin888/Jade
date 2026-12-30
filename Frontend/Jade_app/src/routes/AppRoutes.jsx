import { Routes, Route } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import StudentLayout from '../layouts/StudentLayout';
import AdminLayout from '../layouts/AdminLayout';
import ProtectedRoute from './ProtectedRoute';
import AdminRoute from './AdminRoute';

// Public Pages
import Home from '../pages/Home';
import About from '../pages/About';
import Contact from '../pages/Contact';
import Cart from '../pages/Cart';

// Auth Pages
import Login from '../pages/auth/Login';
import Register from '../pages/auth/Register';
import ForgotPassword from '../pages/auth/ForgotPassword';

// Notes Pages
import Notes from '../pages/notes/Notes';
import NoteDetails from '../pages/notes/NoteDetails';
import PurchasedNotes from '../pages/notes/PurchasedNotes';

// Tuition Pages
import Tuition from '../pages/tuition/Tuition';
import CourseDetailsPage from '../pages/tuition/CourseDetails';
import MyCourses from '../pages/tuition/MyCourses';

// Student Pages
import StudentDashboard from '../pages/student/Dashboard';
import Profile from '../pages/student/Profile';
import MyLibrary from '../pages/student/MyLibrary';
import StudentOrders from '../pages/student/Orders';
import StudentPayments from '../pages/student/Payments';

// Admin Pages
import AdminDashboard from '../pages/admin/Dashboard';
import AdminStudents from '../pages/admin/Students';
import AdminNotes from '../pages/admin/Notes';
import AdminCourses from '../pages/admin/Courses';
import AdminOrders from '../pages/admin/Orders';
import AdminPayments from '../pages/admin/Payments';
import AdminUsers from '../pages/admin/Users';

const AppRoutes = () => {
  return (
    <Routes>
      {/* ── Public Routes ── */}
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="cart" element={<Cart />} />
        <Route path="notes" element={<Notes />} />
        <Route path="notes/:id" element={<NoteDetails />} />
        <Route path="tuition" element={<Tuition />} />
        <Route path="tuition/:id" element={<CourseDetailsPage />} />
      </Route>

      {/* ── Auth Routes ── */}
      <Route element={<MainLayout />}>
        <Route path="auth/login" element={<Login />} />
        <Route path="auth/register" element={<Register />} />
        <Route path="auth/forgot-password" element={<ForgotPassword />} />
      </Route>

      {/* ── Student Protected Routes ── */}
      <Route element={<ProtectedRoute />}>
        <Route element={<StudentLayout />}>
          <Route path="student/dashboard" element={<StudentDashboard />} />
          <Route path="student/profile" element={<Profile />} />
          <Route path="student/library" element={<MyLibrary />} />
          <Route path="student/orders" element={<StudentOrders />} />
          <Route path="student/payments" element={<StudentPayments />} />
          <Route path="notes/purchased" element={<PurchasedNotes />} />
          <Route path="tuition/my-courses" element={<MyCourses />} />
        </Route>
      </Route>

      {/* ── Admin Protected Routes ── */}
      <Route element={<AdminRoute />}>
        <Route element={<AdminLayout />}>
          <Route path="admin/dashboard" element={<AdminDashboard />} />
          <Route path="admin/students" element={<AdminStudents />} />
          <Route path="admin/notes" element={<AdminNotes />} />
          <Route path="admin/courses" element={<AdminCourses />} />
          <Route path="admin/orders" element={<AdminOrders />} />
          <Route path="admin/payments" element={<AdminPayments />} />
          <Route path="admin/users" element={<AdminUsers />} />
        </Route>
      </Route>
    </Routes>
  );
};

export default AppRoutes;
