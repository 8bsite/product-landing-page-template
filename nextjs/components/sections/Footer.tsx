import type { CSSProperties } from 'react';

/** footer: width-filling HUSHKEY wordmark, links, copyright and the Design: 8B credit (animation: scene:footer) */
export default function Footer() {
  return (
    <footer id="footer" className="footer" data-8b-section="footer">
      <div className="footer__inner wrap">
        <p className="m-text-6 footer__mark" style={{ '--len': "7" } as CSSProperties} data-8b-split="chars">HUSHKEY</p>
        <div className="footer__row">
          <p className="m-text-3">Tactile home controls</p>
          <nav className="footer__links" aria-label="Footer">
            <ul data-8b-items=":scope > li">
              <li>
                <a className="m-link" href="#states">Keys</a>
              </li>
              <li>
                <a className="m-link" href="#modes">Modes</a>
              </li>
              <li>
                <a className="m-link" href="#chords">Chords</a>
              </li>
              <li>
                <a className="m-link" href="#editions">Finishes</a>
              </li>
              <li>
                <a className="m-link" href="#faq">FAQ</a>
              </li>
              <li>
                <a className="m-link" href="#contact">Contact</a>
              </li>
            </ul>
          </nav>
          <p className="m-text-9">© 2026 Hushkey Studio, Rotterdam · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
        </div>
      </div>
    </footer>
  );
}
