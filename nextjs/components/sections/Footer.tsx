import type { CSSProperties } from 'react';

/** footer: tagline, link columns, giant wordmark, copyright with the Design: 8B credit and a legal note (animation: scene:footer) */
export default function Footer() {
  return (
    <footer className="footer on-dark" id="footer" data-8b-section="footer" aria-labelledby="footer-title">
      <div className="footer__sheet m-band-4" aria-hidden="true" />
      <div className="footer__inner l-wrap">
        <div className="footer__top">
          <div className="footer__pitch">
            <h2 className="m-text-5" id="footer-title">Live captions for every call and conversation.</h2>
            <p className="m-text-4">Made for people with hearing loss, by people who live with it.</p>
            {" "}
            <a className="m-link m-text-6" href="#hero">Back to the top</a>
          </div>
          <div className="footer__cols m-text-6" data-8b-items=":scope > .footer__col">
            <div className="footer__col">
              <h2 className="m-text-6">Product</h2>
              <ul>
                <li>
                  <a className="m-link-2" href="#listen">How it works</a>
                </li>
                <li>
                  <a className="m-link-2" href="#calls">On calls</a>
                </li>
                <li>
                  <a className="m-link-2" href="#rooms">In person</a>
                </li>
                <li>
                  <a className="m-link-2" href="#tune">Your captions</a>
                </li>
              </ul>
            </div>
            <div className="footer__col">
              <h2 className="m-text-6">Support</h2>
              <ul>
                <li>
                  <a data-8b-placeholder="email" className="m-link-2" href="mailto:help@linea.example">help@linea.example</a>
                </li>
                <li>
                  <a data-8b-placeholder="phone" className="m-link-2" href="sms:+14150000000">Text (415) 000-0000</a>
                </li>
                <li>
                  <a className="m-link-2" href="#contact">Contact us</a>
                </li>
                <li>
                  <a className="m-link-2" href="#faq">Questions</a>
                </li>
              </ul>
            </div>
            <div className="footer__col">
              <h2 className="m-text-6">Company</h2>
              <ul>
                <li>
                  <a className="m-link-2" href="#voices">Stories</a>
                </li>
                <li>
                  <a className="m-link-2" href="#setup">Getting started</a>
                </li>
                <li>
                  <a className="m-link-2" href="#start">Get the app</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="footer__brand" aria-hidden="true">
          <svg className="footer__logo" viewBox="0 0 40 28">
            <path className="footer__logo-a" pathLength="1" d="M3 19C10 5 17 5 21 14s11 9 16-6" />
            <path className="footer__logo-b" pathLength="1" d="M3 10c7 13 14 13 18 4s11-10 16 5" />
          </svg>
          {" "}
          <p className="footer__word m-text-2" style={{ '--len': "5" } as CSSProperties}>Linea</p>
        </div>
        <div className="footer__legal m-text-7">
          <p>© 2026 Linea Inc. All rights reserved. · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
          <ul data-8b-items=":scope > li">
            <li>
              <a className="m-link" href="#hero">Privacy</a>
            </li>
            <li>
              <a className="m-link" href="#hero">Terms</a>
            </li>
            <li>
              <a className="m-link" href="#hero">Emergency calling</a>
            </li>
          </ul>
        </div>
        <p className="footer__note m-text-7">Captioned calling through Linea is intended for people with hearing loss. Emergency calls placed through Linea work differently from a landline; keep your registered address up to date.</p>
      </div>
    </footer>
  );
}
