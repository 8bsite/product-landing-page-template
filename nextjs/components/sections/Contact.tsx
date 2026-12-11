import ContactForm from '@/components/ui/ContactForm';

/** contact: email, phone and a contact form (placeholders) */
export default function Contact() {
  return (
    <section id="contact" className="contact" data-8b-section="contact" aria-labelledby="contact-title">
      <div className="contact__inner wrap">
        <div className="contact__head">
          <h2 id="contact-title" className="m-text-6" data-8b-motion="deboss">Ask someone who has pressed every key.</h2>
          <p className="m-text">Questions about your hub, a house with many rooms or a trade order — the studio answers within a working day.</p>
          <dl className="contact__details" data-8b-items=":scope > div">
            <div>
              <dt className="m-text-9">Email</dt>
              <dd>
                <a data-8b-placeholder="email" className="m-link" href="mailto:hello@hushkey.example">hello@hushkey.example</a>
              </dd>
            </div>
            <div>
              <dt className="m-text-9">Phone</dt>
              <dd>
                <a data-8b-placeholder="phone" className="m-link" href="tel:+31100000000">+31 10 000 0000</a>
              </dd>
            </div>
            <div>
              <dt className="m-text-9">Studio</dt>
              <dd className="m-text">Rotterdam, open Thursdays by appointment</dd>
            </div>
          </dl>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
