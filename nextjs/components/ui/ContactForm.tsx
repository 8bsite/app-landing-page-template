'use client';

import { useState, type FormEvent } from 'react';

const OK = 'Thanks — a person from our team will write back within a day.';
const ERROR = 'Please add your name, a valid email and a short message.';

/**
 * The contact form. It only checks the fields and shows a line: nothing is sent anywhere yet.
 * To receive messages, post the form data to your endpoint inside submit(), or remove the form.
 */
export default function ContactForm() {
  const [status, setStatus] = useState('');
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const valid = form.checkValidity();
    setStatus(valid ? OK : ERROR);
    if (valid) form.reset();
    else form.querySelector<HTMLElement>(':invalid')?.focus();
  };
  return (
    <form data-8b-placeholder="form" className="contact__form" id="contact-form" noValidate data-msg-ok={OK} data-msg-error={ERROR} onSubmit={submit}>
      <h3 className="m-text-5">Send us a note</h3>
      <div className="m-field">
        <label className="m-field__label" htmlFor="contact-name">Your name</label>
        <input className="m-field__input" id="contact-name" name="name" type="text" autoComplete="name" required />
      </div>
      <div className="m-field">
        <label className="m-field__label" htmlFor="contact-email">Email</label>
        <input className="m-field__input" id="contact-email" name="email" type="email" autoComplete="email" required />
      </div>
      <div className="m-field">
        <label className="m-field__label" htmlFor="contact-message">How can we help?</label>
        <textarea className="m-field__input" id="contact-message" name="message" rows={4} required />
      </div>
      {" "}
      <button className="m-btn-2" type="submit">
        <span className="m-btn__label">Send message</span>
        <span className="m-btn__wave" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
      </button>
      {" "}
      <p className="contact__status m-text-8" role="status" aria-live="polite">{status}</p>
    </form>
  );
}
