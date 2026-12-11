import ContactForm from '@/components/ui/ContactForm';

/** contact: support hours, a photo, three ways to reach the team and a contact form (placeholders) */
export default function Contact() {
  return (
    <section className="contact" id="contact" data-8b-section="contact" aria-labelledby="contact-title">
      <div className="contact__sheet m-band-2" aria-hidden="true" data-8b-motion="bandRise" />
      <div className="contact__inner l-wrap">
        <div className="contact__info">
          <h2 className="m-text-3" id="contact-title" data-8b-motion="captionIn" data-8b-split="lines">Talk to a person, any way you like.</h2>
          <p className="m-text-4">Our support team answers by text, email or captioned video call — every day from 7 am to 11 pm Eastern.</p>
          <figure className="contact__photo">
            <img src="https://images.unsplash.com/photo-1766066014237-00645c74e9c6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Y3VzdG9tZXIlMjBzdXBwb3J0JTIwd29tYW4lMjBoZWFkc2V0JTIwc21pbGluZ3xlbnwxfDB8fHwxNzkxMjA5NjI1fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=600&amp;q=60" width="1600" height="1067" alt="A smiling support specialist wearing a headset at her desk" loading="lazy" decoding="async" />
          </figure>
          <ul className="contact__ways" data-8b-items=":scope > li">
            <li>
              <p className="m-text-6">Text us</p>
              <a data-8b-placeholder="phone" className="m-link m-text-5" href="sms:+14150000000">(415) 000-0000</a>
            </li>
            <li>
              <p className="m-text-6">Email</p>
              <a data-8b-placeholder="email" className="m-link m-text-5" href="mailto:help@linea.example">help@linea.example</a>
            </li>
            <li>
              <p className="m-text-6">Video call</p>
              <a className="m-link m-text-5" href="#contact-form">Book a captioned call</a>
            </li>
          </ul>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
