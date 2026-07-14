import { useState } from "react";
import type { FormEvent } from "react";
import { img } from "../lib/assets";

const socials = [
  { name: "Facebook", file: "facebook-b6d353cb67.png", href: "https://www.facebook.com" },
  { name: "Twitter", file: "twitter-fdefcd1e07.png", href: "https://www.twitter.com" },
  { name: "LinkedIn", file: "linkedin-67c6435d34.png", href: "https://www.linkedin.com" },
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    e.currentTarget.reset();
  };

  return (
    <section className="contact" id="contact">
      <div className="contact__inner">
        <div className="contact__info">
          <h2>Contact Us</h2>
          <p>6116 Ca-9 Felton, Ca 95018</p>
          <p>
            <a href="mailto:scmafit@yahoo.com">scmafit@yahoo.com</a>
          </p>
          <p>
            <a href="tel:831-704-7163">831-704-7163</a>
          </p>
          <div className="contact__social">
            {socials.map((s) => (
              <a key={s.name} href={s.href} target="_blank" rel="noreferrer" aria-label={s.name}>
                <img src={img(s.file)} alt={s.name} />
              </a>
            ))}
          </div>
        </div>
        <form className="contact-form" onSubmit={onSubmit}>
          <div className="contact-form__row">
            <div className="contact-form__field">
              <label htmlFor="cf-name">Name *</label>
              <input id="cf-name" type="text" placeholder="Enter your name" required />
            </div>
            <div className="contact-form__field">
              <label htmlFor="cf-email">Email *</label>
              <input id="cf-email" type="email" placeholder="Enter your email" required />
            </div>
          </div>
          <div className="contact-form__row">
            <div className="contact-form__field">
              <label htmlFor="cf-phone">Phone</label>
              <input id="cf-phone" type="tel" placeholder="Enter your phone number" />
            </div>
            <div className="contact-form__field">
              <label htmlFor="cf-address">Address</label>
              <input id="cf-address" type="text" placeholder="Enter your address" />
            </div>
          </div>
          <div className="contact-form__field">
            <label htmlFor="cf-subject">Subject</label>
            <input id="cf-subject" type="text" placeholder="Type the subject" />
          </div>
          <div className="contact-form__field">
            <label htmlFor="cf-message">Message</label>
            <textarea id="cf-message" placeholder="Type your message here..." />
          </div>
          <button type="submit">Submit</button>
          {submitted && (
            <p className="contact-form__success">Thanks for submitting!</p>
          )}
        </form>
      </div>
    </section>
  );
}
