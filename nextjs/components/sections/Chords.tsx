import type { CSSProperties } from 'react';

/** chords: two keys meet and their outlines melt into one (chords) (animation: scene:chords) */
export default function Chords() {
  return (
    <section id="chords" className="chords" data-8b-section="chords" aria-labelledby="chords-title">
      <div className="chords__inner wrap">
        <header className="chords__head">
          <h2 id="chords-title" className="m-text-2" data-8b-motion="deboss">Press two at once. Get a third.</h2>
          <p className="m-text">Hold two keys together and Hushkey remembers them as a chord. The panel never grows; it simply learns more words, and your hand learns them with it.</p>
        </header>
        <div className="chords__track">
          <div className="chords__stage">
            <div className="chords__art" aria-hidden="true">
              <svg className="chords__contour" viewBox="0 0 36 34" preserveAspectRatio="none">
                <path d="M 9.8 15.8 C 10.1 19.2 9.7 19.6 8.2 21.1 A 6.1 6.1 0 1 0 17.9 28.1 C 18.7 26.2 19 25.7 22.4 24.9 A 10.2 10.2 0 1 0 9.8 15.8 Z" />
              </svg>
              {" "}
              <span className="m-key is-on chords__a">
                <span className="m-key__cap">
                  <span className="m-key__dent" />
                </span>
                <span className="m-key__label">Lamp</span>
              </span>
              {" "}
              <span className="m-key is-on chords__b">
                <span className="m-key__cap">
                  <span className="m-key__dent" />
                </span>
                <span className="m-key__label">Lock</span>
              </span>
            </div>
            <p className="m-text-5 chords__result">Lamp + Lock = <strong>Goodnight</strong></p>
          </div>
        </div>
        <ul className="chords__list" data-8b-items=":scope > li">
          <li className="chords__item">
            <svg className="chords__mini" viewBox="0 0 20 20" aria-hidden="true" data-8b-motion="contour" style={{ '--contour-length': "46.1686" } as CSSProperties}>
              <path d="M 5.4 9 C 5.5 11 5.3 11.2 4.4 12 A 3.6 3.6 0 1 0 10 16.2 C 10.5 15 10.7 14.7 12.6 14.2 A 5.8 5.8 0 1 0 5.4 9 Z" />
              <circle cx="11.2" cy="8.6" r="4.6" />
              <circle cx="6.73" cy="14.74" r="2.6" />
            </svg>
            {" "}
            <div>
              <h3 className="m-text-5">Goodnight</h3>
              <p className="m-text-8"><span className="m-text-4">Lamp + Lock</span> — Lights down to a glow, doors locked, heat set for the night.</p>
            </div>
          </li>
          <li className="chords__item">
            <svg className="chords__mini" viewBox="0 0 20 20" aria-hidden="true" data-8b-motion="contour" style={{ '--contour-length': "46.1686" } as CSSProperties}>
              <path d="M 5.4 9 C 5.5 11 5.3 11.2 4.4 12 A 3.6 3.6 0 1 0 10 16.2 C 10.5 15 10.7 14.7 12.6 14.2 A 5.8 5.8 0 1 0 5.4 9 Z" />
              <circle cx="11.2" cy="8.6" r="4.6" />
              <circle cx="6.73" cy="14.74" r="2.6" />
            </svg>
            {" "}
            <div>
              <h3 className="m-text-5">Cinema</h3>
              <p className="m-text-8"><span className="m-text-4">Music + Blinds</span> — Blinds shut, lamps low, the speaker turns up by two steps.</p>
            </div>
          </li>
          <li className="chords__item">
            <svg className="chords__mini" viewBox="0 0 20 20" aria-hidden="true" data-8b-motion="contour" style={{ '--contour-length': "46.1686" } as CSSProperties}>
              <path d="M 5.4 9 C 5.5 11 5.3 11.2 4.4 12 A 3.6 3.6 0 1 0 10 16.2 C 10.5 15 10.7 14.7 12.6 14.2 A 5.8 5.8 0 1 0 5.4 9 Z" />
              <circle cx="11.2" cy="8.6" r="4.6" />
              <circle cx="6.73" cy="14.74" r="2.6" />
            </svg>
            {" "}
            <div>
              <h3 className="m-text-5">Sunday</h3>
              <p className="m-text-8"><span className="m-text-4">Heat + Kettle</span> — Warm floors and the kettle on at nine, with no alarm at all.</p>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
