# 🎓 Student Learning Platform

A full-stack web application for students to access notes, video courses, and tuition materials. Built with **React + Vite** on the frontend and **Node.js + Express + MongoDB** on the backend.

---

## 📁 Project Structure

```
student-learning-platform/
│
├── client/                         # React Frontend (Vite)
│   ├── public/
│   │   ├── favicon.ico
│   │   └── assets/
│   │
│   └── src/
│       ├── assets/
│       │   ├── images/
│       │   ├── icons/
│       │   └── fonts/
│       │
│       ├── components/
│       │   ├── common/
│       │   │   ├── Button.jsx
│       │   │   ├── Modal.jsx
│       │   │   ├── Loader.jsx
│       │   │   └── Navbar.jsx
│       │   │
│       │   ├── notes/
│       │   │   ├── NoteCard.jsx
│       │   │   ├── NotePreview.jsx
│       │   │   └── NoteFilter.jsx
│       │   │
│       │   ├── tuition/
│       │   │   ├── CourseCard.jsx
│       │   │   ├── CourseDetails.jsx
│       │   │   └── VideoPlayer.jsx
│       │   │
│       │   └── admin/
│       │       ├── Sidebar.jsx
│       │       ├── StatsCard.jsx
│       │       └── DataTable.jsx
│       │
│       ├── pages/
│       │   ├── Home.jsx
│       │   ├── About.jsx
│       │   ├── Contact.jsx
│       │   │
│       │   ├── auth/
│       │   │   ├── Login.jsx
│       │   │   ├── Register.jsx
│       │   │   └── ForgotPassword.jsx
│       │   │
│       │   ├── notes/
│       │   │   ├── Notes.jsx
│       │   │   ├── NoteDetails.jsx
│       │   │   └── PurchasedNotes.jsx
│       │   │
│       │   ├── tuition/
│       │   │   ├── Tuition.jsx
│       │   │   ├── CourseDetails.jsx
│       │   │   └── MyCourses.jsx
│       │   │
│       │   ├── student/
│       │   │   ├── Dashboard.jsx
│       │   │   ├── Profile.jsx
│       │   │   ├── MyLibrary.jsx
│       │   │   ├── Orders.jsx
│       │   │   └── Payments.jsx
│       │   │
│       │   └── admin/
│       │       ├── Dashboard.jsx
│       │       ├── Students.jsx
│       │       ├── Notes.jsx
│       │       ├── Courses.jsx
│       │       ├── Orders.jsx
│       │       ├── Payments.jsx
│       │       └── Users.jsx
│       │
│       ├── layouts/
│       │   ├── MainLayout.jsx
│       │   ├── StudentLayout.jsx
│       │   └── AdminLayout.jsx
│       │
│       ├── routes/
│       │   ├── AppRoutes.jsx
│       │   ├── ProtectedRoute.jsx
│       │   └── AdminRoute.jsx
│       │
│       ├── services/
│       │   ├── api.js
│       │   ├── authService.js
│       │   ├── notesService.js
│       │   ├── courseService.js
│       │   └── paymentService.js
│       │
│       ├── context/
│       │   ├── AuthContext.jsx
│       │   └── CartContext.jsx
│       │
│       ├── hooks/
│       │   ├── useAuth.js
│       │   └── useFetch.js
│       │
│       ├── utils/
│       │   ├── constants.js
│       │   ├── formatPrice.js
│       │   └── validators.js
│       │
│       ├── App.jsx
│       ├── main.jsx
│       └── index.css
│
├── server/                         # Node.js + Express Backend
│   ├── config/
│   │   ├── db.js
│   │   ├── cloudinary.js
│   │   └── env.js
│   │
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── userController.js
│   │   ├── noteController.js
│   │   ├── courseController.js
│   │   ├── orderController.js
│   │   ├── paymentController.js
│   │   └── adminController.js
│   │
│   ├── models/
│   │   ├── User.js
│   │   ├── Note.js
│   │   ├── Subject.js
│   │   ├── Course.js
│   │   ├── Order.js
│   │   ├── Payment.js
│   │   └── Enrollment.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── userRoutes.js
│   │   ├── noteRoutes.js
│   │   ├── courseRoutes.js
│   │   ├── orderRoutes.js
│   │   ├── paymentRoutes.js
│   │   └── adminRoutes.js
│   │
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   ├── adminMiddleware.js
│   │   ├── errorMiddleware.js
│   │   └── uploadMiddleware.js
│   │
│   ├── services/
│   │   ├── authService.js
│   │   ├── paymentService.js
│   │   ├── fileService.js
│   │   └── emailService.js
│   │
│   ├── utils/
│   │   ├── generateToken.js
│   │   ├── generateOrderId.js
│   │   └── watermarkPdf.js
│   │
│   ├── uploads/
│   │   └── .gitkeep
│   │
│   ├── app.js
│   └── server.js
│
├── .env
├── .gitignore
├── package.json
└── README.md
```

---

## 🚀 Tech Stack

### Frontend
| Tech | Purpose |
|------|---------|
| React 19 + Vite | UI Framework & Build Tool |
| React Router v7 | Client-side Routing |
| Axios | HTTP Client |
| Context API | State Management |

### Backend
| Tech | Purpose |
|------|---------|
| Node.js + Express | Server Framework |
| MongoDB + Mongoose | Database & ODM |
| JWT | Authentication Tokens |
| Cloudinary | File/Image/PDF Storage |
| Razorpay | Payment Gateway |
| Nodemailer | Email Service |
| Multer | File Upload Middleware |
| pdf-lib | PDF Watermarking |

---

## ⚙️ Getting Started

### Prerequisites
- Node.js >= 18
- MongoDB (local or Atlas)
- Cloudinary account
- Razorpay account

### 1. Clone the repository
```bash
git clone <repo-url>
cd student-learning-platform
```

### 2. Install Dependencies

**Root (Backend):**
```bash
npm install
```

**Client (Frontend):**
```bash
cd client
npm install
```

### 3. Environment Variables

Create a `.env` file at the root:
```env
# Server
PORT=5000
NODE_ENV=development

# MongoDB
MONGO_URI=mongodb://localhost:27017/student-learning-platform

# JWT
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRE=7d

# Cloudinary
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Razorpay
RAZORPAY_KEY_ID=your_key_id
RAZORPAY_KEY_SECRET=your_key_secret

# Email (Nodemailer)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password

# Client URL (for CORS)
CLIENT_URL=http://localhost:5173
```

### 4. Run the Application

**Backend (from root):**
```bash
npm run dev
```

**Frontend (from `client/`):**
```bash
npm run dev
```

---

## 🔐 Authentication Flow

1. User registers → JWT token issued → stored in `localStorage`
2. Protected routes verify token via `authMiddleware.js`
3. Admin routes additionally check `role === 'admin'` via `adminMiddleware.js`
4. Token refresh handled via `authService.js`

---

## 💳 Payment Flow

1. Student selects a Note/Course → added to cart
2. Checkout → `orderController.js` creates a pending order
3. Razorpay payment initiated → `paymentController.js` verifies signature
4. On success → order marked `paid`, enrollment/access granted
5. PDF notes delivered with user-specific watermark via `watermarkPdf.js`

---

## 🌐 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login user |
| POST | `/api/auth/forgot-password` | Send reset email |
| GET | `/api/notes` | Get all notes |
| GET | `/api/notes/:id` | Get note details |
| POST | `/api/orders` | Create new order |
| POST | `/api/payments/verify` | Verify Razorpay payment |
| GET | `/api/courses` | Get all courses |
| GET | `/api/admin/dashboard` | Admin stats |

---

## 📄 License

MIT License — feel free to use and modify.

---

## 👨‍💻 Author

Built with ❤️ for students.
