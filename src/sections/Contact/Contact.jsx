import React, { useState } from 'react';
import { profile } from 'data';
import {
  Button,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  Reveal,
  SectionHeading,
  SendIcon,
} from 'components/ui';
import styles from './Contact.module.css';

const endpoint = process.env.REACT_APP_FORMSPREE_URL;
const initialForm = { name: '', email: '', message: '' };

const channels = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, Icon: MailIcon },
  { label: 'GitHub', value: 'View my code', href: profile.socials.github, Icon: GitHubIcon },
  { label: 'LinkedIn', value: 'Connect on LinkedIn', href: profile.socials.linkedin, Icon: LinkedInIcon },
];

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState('');
  const [copyStatus, setCopyStatus] = useState('');

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyStatus('Email copied');
    } catch {
      setCopyStatus('Select the email address above to copy it.');
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setStatus('');
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status === 'sending') return;
    if (endpoint) {
      setStatus('sending');
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 15000);
      try {
        const result = await fetch(endpoint, {
          method: 'POST',
          headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
          body: JSON.stringify(form),
          signal: controller.signal,
        });
        if (!result.ok) throw new Error();
        setStatus('submitted');
        setForm(initialForm);
      } catch {
        setStatus('error');
      } finally {
        clearTimeout(timeout);
      }
      return;
    }
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus('draft');
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className={styles.panel}>
          <div className={styles.glow} aria-hidden="true" />

          <div className={styles.intro}>
            <SectionHeading
              eyebrow="Contact"
              title="Get in touch"
              subtitle="Have an engineering role or a project in mind? I’d love to hear about it."
            />
            <ul className={styles.channels}>
              {channels.map(({ label, value, href, Icon }, index) => (
                <Reveal as="li" key={label} delay={index * 100}>
                  <a
                    href={href}
                    className={styles.channel}
                    {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    <span className={styles.channelIcon}>
                      <Icon size={18} />
                    </span>
                    <span>
                      <small>{label}</small>
                      {value}
                    </span>
                  </a>
                </Reveal>
              ))}
            </ul>
            <button type="button" onClick={copyEmail} className={styles.copy}>Copy email address</button>
            <span className={styles.note} role="status">{copyStatus}</span>
          </div>

          <Reveal as="form" delay={150} className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.field}>
              <input
                id="name"
                name="name"
                autoComplete="name"
                disabled={status === 'sending'}
                required
                placeholder=" "
                value={form.name}
                onChange={handleChange}
              />
              <label htmlFor="name">Your name</label>
            </div>
            <div className={styles.field}>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                disabled={status === 'sending'}
                required
                placeholder=" "
                value={form.email}
                onChange={handleChange}
              />
              <label htmlFor="email">Email address</label>
            </div>
            <div className={styles.field}>
              <textarea
                id="message"
                name="message"
                rows={5}
                disabled={status === 'sending'}
                required
                placeholder=" "
                value={form.message}
                onChange={handleChange}
              />
              <label htmlFor="message">Your message</label>
            </div>
            <Button as="button" type="submit" disabled={status === 'sending'} icon={<SendIcon size={16} />} className={styles.submit}>
              {status === 'sending' ? 'Sending…' : endpoint ? 'Send message' : 'Open email draft'}
            </Button>
            <p className={styles.note} role="status">
              {status === 'submitted' && 'Thanks! Your message was submitted.'}
              {status === 'error' && 'Submission could not be confirmed. Please try again or email me directly.'}
              {status === 'draft' && (
                <>
                  Send the draft in your mail app. If it didn&apos;t open, email me at{' '}
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>.
                </>
              )}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
