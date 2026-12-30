import { useState } from 'react';
import Button from '../components/common/Button';
import api from '../services/api';
import styles from './Contact.module.css';

const FAQS = [
  { q: 'How do I access purchased notes?', a: 'After payment, go to Student Dashboard → My Library to download your notes.' },
  { q: 'Are video courses accessible forever?', a: 'Yes! Once purchased, you have lifetime access to all enrolled courses.' },
  { q: 'What payment methods are accepted?', a: 'We accept UPI, credit/debit cards, net banking, and wallets via Razorpay.' },
  { q: 'Can I get a refund?', a: 'Yes, we offer a 30-day money-back guarantee on all purchases.' },
];

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [openFaq, setOpenFaq] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await api.post('/contact', form);
      setSent(true);
    } catch (err) {
      setError(err.message || 'We could not send your message right now. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {/* Hero */}
      <section className={styles.hero}>
        <div className="container">
          <span className="section-label">Contact Us</span>
          <h1 className={styles.title}>We're here to <span className="text-gradient">help you</span></h1>
          <p className={styles.desc}>Have a question, feedback, or need support? Reach out to us and we'll get back to you within 24 hours.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className={styles.grid}>
            {/* Form */}
            <div className={styles.formCard}>
              <h2 className={styles.formTitle}>Send a Message</h2>
              {sent ? (
                <div className={styles.success}>
                  <span>✅</span>
                  <h3>Message Sent!</h3>
                  <p>We'll get back to you within 24 hours.</p>
                  <Button variant="outline" onClick={() => { setSent(false); setError(''); setForm({ name:'',email:'',subject:'',message:'' }); }}>Send Another</Button>
                </div>
              ) : (
                <form className={styles.form} onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label className="form-label">Your Name</label>
                    <input className="form-input" type="text" placeholder="John Doe" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Email Address</label>
                    <input className="form-input" type="email" placeholder="john@example.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Subject</label>
                    <input className="form-input" type="text" placeholder="How can we help?" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Message</label>
                    <textarea className={`form-input ${styles.textarea}`} placeholder="Write your message..." value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} rows={5} required />
                  </div>
                  {error && <p className={styles.error} role="alert">{error}</p>}
                  <Button variant="primary" size="lg" fullWidth loading={loading} type="submit">Send Message</Button>
                </form>
              )}
            </div>

            {/* Info + FAQ */}
            <div className={styles.infoCol}>
              <div className={styles.infoCard}>
                <h3 className={styles.infoTitle}>Contact Info</h3>
                <div className={styles.infoItem}><span>📧</span><a className={styles.emailLink} href="mailto:jelinjelin888@gmail.com">jelinjelin888@gmail.com</a></div>
                <div className={styles.infoItem}><span>📞</span><span>+91 8778827753 / 8925175691</span></div>
                <div className={styles.infoItem}><span>⏰</span><span>Mon–Sat, 9am–6pm IST</span></div>
              </div>

              <div className={styles.faqCard}>
                <h3 className={styles.infoTitle}>FAQs</h3>
                {FAQS.map((faq, i) => (
                  <div key={i} className={styles.faqItem}>
                    <button className={styles.faqQ} onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                      <span>{faq.q}</span>
                      <span className={styles.faqArrow}>{openFaq === i ? '▲' : '▼'}</span>
                    </button>
                    {openFaq === i && <p className={styles.faqA}>{faq.a}</p>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
