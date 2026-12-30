import styles from './About.module.css';
import founderImg from '../assets/founder-jelin.jpeg';

const VALUES = [
  { icon: '🎯', title: 'Accuracy', desc: 'Every note is curated and verified for correctness — from school basics to Anna University engineering syllabi.' },
  { icon: '💡', title: 'Innovation', desc: 'We constantly evolve the platform using student feedback and the latest industry technologies.' },
  { icon: '❤️', title: 'Accessibility', desc: 'Premium quality education at prices every student can afford — free and paid tiers for all.' },
  { icon: '🚀', title: 'Real-World Ready', desc: 'Beyond notes, we offer live Full-Stack internships so students graduate with production experience.' },
];

const STATS = [
  { value: 'BE & ME', label: 'Anna University Notes' },
  { value: 'Class 6–12', label: 'School Notes' },
  { value: '100%', label: 'Built from Passion' },
  { value: '2026', label: 'Founded' },
];

const About = () => (
  <div>
    {/* ── Hero ── */}
    <section className={styles.hero}>
      <div className="container">
        <span className="section-label">About Jade</span>
        <h1 className={styles.title}>
          Where Learning Meets{' '}
          <span className="text-gradient">Real-World Impact</span>
        </h1>
        <p className={styles.desc}>
          Founded in 2026 by Jelin Deepa — Jade is a modern EdTech platform dedicated to bridging
          the gap between traditional learning and industry requirements.
        </p>
      </div>
    </section>

    {/* ── Story / Mission ── */}
    <section className="section">
      <div className="container">
        <div className={styles.missionGrid}>
          <div>
            <span className="section-label">Our Mission</span>
            <h2 className={styles.sectionTitle}>Empowering students with knowledge <em>and</em> experience</h2>
            <p className={styles.text}>
              We empower students with high-quality study notes, interactive classes, and practical
              learning resources designed to build true technical confidence — from Class 6 school
              subjects all the way through Anna University BE &amp; ME programmes.
            </p>
            <p className={styles.text}>
              Beyond academics, Jade functions as a <strong>real-world launchpad</strong>. We offer
              hands-on Full-Stack Development Internships where students work on live projects,
              master modern software architectures, and gain true production-level experience.
            </p>
            <div className={styles.statGrid}>
              {STATS.map((s) => (
                <div key={s.label} className={styles.statCard}>
                  <span className={styles.statValue}>{s.value}</span>
                  <span className={styles.statLabel}>{s.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className={styles.missionVisual}>
            <div className={styles.glowRing}>
              <div className={styles.bigEmoji}>🎓</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* ── Values ── */}
    <section className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Our Values</span>
          <h2 className="section-title">
            What drives <span className="text-gradient">everything we do</span>
          </h2>
        </div>
        <div className="grid-4">
          {VALUES.map((v) => (
            <div key={v.title} className="card">
              <span style={{ fontSize: '2rem' }}>{v.icon}</span>
              <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', marginTop: '0.5rem' }}>
                {v.title}
              </h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                {v.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* ── Founder ── */}
    <section className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-label">The Person Behind Jade</span>
          <h2 className="section-title">
            Meet <span className="text-gradient">Jelin Deepa</span>
          </h2>
        </div>

        <div className={styles.founderCard}>
          <div className={styles.founderImageWrap}>
            <img
              src={founderImg}
              alt="Jelin Deepa — Founder of Jade"
              className={styles.founderImg}
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'flex';
              }}
            />
            <div className={styles.founderFallback}>👩‍💻</div>
          </div>

          <div className={styles.founderContent}>
            <div className={styles.founderBadge}>Founder &amp; CEO</div>
            <h3 className={styles.founderName}>Jelin Deepa</h3>
            <p className={styles.founderBio}>
              Founded in 2026, Jade was born from a simple but powerful observation — students
              struggle not just with finding resources, but with finding resources that actually
              prepare them for the real world.
            </p>
            <p className={styles.founderBio}>
              As a Full-Stack Developer, I built Jade from the ground up: every line of code, every
              curated note, and every learning pathway. Jade isn't a company with dozens of people
              behind it — it's a focused, passionate solo mission to transform how students learn and
              transition into their careers.
            </p>
            <div className={styles.founderTags}>
              <span className={styles.tag}>Full-Stack Developer</span>
              <span className={styles.tag}>EdTech Builder</span>
              <span className={styles.tag}>Anna University</span>
              <span className={styles.tag}>Internship Mentor</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* ── Internship CTA ── */}
    <section className={styles.ctaSection}>
      <div className="container">
        <div className={styles.ctaBox}>
          <span style={{ fontSize: '3rem' }}>🚀</span>
          <h2 className={styles.ctaTitle}>Ready to go beyond textbooks?</h2>
          <p className={styles.ctaDesc}>
            Join our Full-Stack Development Internship — work on real projects, ship real code,
            and build a portfolio that stands out.
          </p>
          <a href="/contact" className={styles.ctaBtn}>Apply for Internship →</a>
        </div>
      </div>
    </section>
  </div>
);

export default About;
