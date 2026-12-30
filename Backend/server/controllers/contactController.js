import { sendEmail } from '../services/emailService.js';
import { config } from '../config/env.js';

const cleanField = (value) => (typeof value === 'string' ? value.trim() : '');

export const sendContactMessage = async (req, res) => {
  const body = req.body || {};
  const name = cleanField(body.name);
  const email = cleanField(body.email);
  const subject = cleanField(body.subject).replace(/[\r\n]+/g, ' ').slice(0, 200);
  const message = cleanField(body.message);

  if (!name || name.length > 120) {
    return res.status(400).json({ message: 'Please enter a name under 120 characters.' });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    return res.status(400).json({ message: 'Please enter a valid email address.' });
  }
  if (!subject) {
    return res.status(400).json({ message: 'Please enter a subject.' });
  }
  if (!message || message.length > 5000) {
    return res.status(400).json({ message: 'Please enter a message under 5000 characters.' });
  }

  try {
    await sendEmail({
      to: config.email.recipient,
      replyTo: email,
      subject: `Website contact: ${subject}`,
      text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`,
    });
    return res.json({ message: 'Your message has been sent.' });
  } catch (error) {
    console.error('Failed to deliver a website contact message:', error.message);
    return res.status(503).json({ message: 'We could not send your message right now. Please try again later.' });
  }
};
