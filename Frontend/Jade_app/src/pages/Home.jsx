import { Link } from 'react-router-dom';
import Button from '../components/common/Button';
import styles from './Home.module.css';

const FEATURES = [
  { icon: '📄', title: 'Premium Notes', desc: 'Expertly crafted notes for every subject and class, available for instant download.' },
  { icon: '🎥', title: 'Video Tuition', desc: 'HD video courses taught by expert teachers — learn at your own pace, anytime.' },
  { icon: '🔒', title: 'Secure Payments', desc: 'Safe and instant payments via Razorpay with automatic access delivery.' },
  { icon: '📊', title: 'Track Progress', desc: 'Personalized dashboard to track your learning journey and purchased materials.' },
];

const STATS = [
  { label: 'Students', value: '10,000+' },
  { label: 'Notes Available', value: '500+' },
  { label: 'Video Courses', value: '120+' },
  { label: 'Subjects', value: '15+' },
];

const SUBJECTS = [
  { emoji: '🔢', name: 'Mathematics' },
  { emoji: '⚗️', name: 'Chemistry' },
  { emoji: '🔬', name: 'Physics' },
  { emoji: '🧬', name: 'Biology' },
  { emoji: '💻', name: 'Computer Sc.' },
  { emoji: '📖', name: 'English' },
  { emoji: '💰', name: 'Economics' },
  { emoji: '🌍', name: 'Geography' },
];

const Home = () => (
  <div className={styles.page}>
    {/* ── Hero ── */}
    <section className={styles.hero}>
      <div className={styles.heroBg}>
        <div className={styles.orb1} />
        <div className={styles.orb2} />
      </div>
      <div className={`container ${styles.heroContent}`}>
        <span className="section-label animate-fade-in">🎓 India's #1 Student Learning Platform</span>
        <h1 className={`${styles.heroTitle} animate-fade-in-up`}>
          Learn Smarter,<br />
          <span className="text-gradient">Score Higher</span>
        </h1>
        <p className={`${styles.heroDesc} animate-fade-in-up`}>
          Access premium study notes, HD video tuition, and expert guidance for Class 6–12.
          Designed to make learning effective, affordable, and accessible.
        </p>
        <div className={`${styles.heroCta} animate-fade-in-up`}>
          <Link to="/notes">
            <Button variant="primary" size="lg" rightIcon="→">Explore Notes</Button>
          </Link>
          <Link to="/tuition">
            <Button variant="outline" size="lg" leftIcon="🎥">Browse Courses</Button>
          </Link>
        </div>

        {/* Stats */}
        <div className={styles.heroStats}>
          {STATS.map((s) => (
            <div key={s.label} className={styles.heroStat}>
              <span className={styles.heroStatVal}>{s.value}</span>
              <span className={styles.heroStatLabel}>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* ── Features ── */}
    <section className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Why Choose Us</span>
          <h2 className="section-title">Everything you need to <span className="text-gradient">excel</span></h2>
          <p className="section-desc">A complete platform built for students who want to achieve their best academic performance.</p>
        </div>
        <div className="grid-4">
          {FEATURES.map((f) => (
            <div key={f.title} className={styles.featureCard}>
              <span className={styles.featureIcon}>{f.icon}</span>
              <h3 className={styles.featureTitle}>{f.title}</h3>
              <p className={styles.featureDesc}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* ── Subjects ── */}
    <section className={`section ${styles.subjectsSection}`}>
      <div className="container">
        <div className="section-header">
          <span className="section-label">Subjects</span>
          <h2 className="section-title">Choose your <span className="text-gradient">subject</span></h2>
        </div>
        <div className={styles.subjectsGrid}>
          {SUBJECTS.map((s) => (
            <Link key={s.name} to={`/notes?subject=${s.name}`} className={styles.subjectPill}>
              <span>{s.emoji}</span>
              <span>{s.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>

    {/* ── CTA Banner ── */}
    <section className="section">
      <div className="container">
        <div className={styles.ctaBanner}>
          <div className={styles.ctaOrb} />
          <div className={styles.ctaContent}>
            <h2 className={styles.ctaTitle}>Ready to start learning?</h2>
            <p className={styles.ctaDesc}>Join 10,000+ students already achieving better grades with EduJade.</p>
            <Link to="/auth/register">
              <Button variant="secondary" size="lg">Get Started Free</Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  </div>
);

export default Home;
