'use client';

import { useState, type CSSProperties, type FormEvent } from 'react';

const SENT = 'Thank you — the studio will reply within a working day.';
const INVALID = 'Please add your name, a valid email and a few words.';

/**
 * The contact form. It only checks the fields and shows a line: nothing is sent anywhere yet.
 * To receive messages, post the form data to your endpoint (Formspree, a Next.js route handler on a server build,
 * your own API) inside submit(), or remove the form.
 */
export default function ContactForm() {
  const [status, setStatus] = useState('');
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const valid = form.checkValidity();
    setStatus(valid ? SENT : INVALID);
    if (valid) form.reset();
    else form.querySelector<HTMLElement>(':invalid')?.focus();
  };
  return (
    <form data-8b-placeholder="form" className="contact__form" noValidate data-sent={SENT} data-invalid={INVALID} onSubmit={submit}>
      <div className="contact__field" data-8b-motion="rise" style={{ '--rise-delay': '0s' } as CSSProperties}>
        <label className="m-text-4" htmlFor="contact-name">Name</label>
        <input className="m-field" id="contact-name" name="name" type="text" autoComplete="name" required />
      </div>
      <div className="contact__field" data-8b-motion="rise" style={{ '--rise-delay': '0.08s' } as CSSProperties}>
        <label className="m-text-4" htmlFor="contact-email">Email</label>
        <input className="m-field" id="contact-email" name="email" type="email" autoComplete="email" required />
      </div>
      <div className="contact__field contact__field--wide" data-8b-motion="rise" style={{ '--rise-delay': '0.16s' } as CSSProperties}>
        <label className="m-text-4" htmlFor="contact-topic">About</label>
        <select className="m-field" id="contact-topic" name="topic">
          <option>A pre-order</option>
          <option>Setting up with my hub</option>
          <option>A trade or multi-room order</option>
          <option>Something else</option>
        </select>
      </div>
      <div className="contact__field contact__field--wide" data-8b-motion="rise" style={{ '--rise-delay': '0s' } as CSSProperties}>
        <label className="m-text-4" htmlFor="contact-message">Message</label>
        <textarea className="m-field" id="contact-message" name="message" rows={5} required />
      </div>
      <div className="contact__actions">
        <button className="m-btn-2" type="submit">
          <span className="m-btn-2__dent" aria-hidden="true" />
          <span className="m-btn-2__label">Send message</span>
        </button>
        {" "}
        <p className="m-text-9 contact__status" role="status" aria-live="polite">{status}</p>
      </div>
    </form>
  );
}
