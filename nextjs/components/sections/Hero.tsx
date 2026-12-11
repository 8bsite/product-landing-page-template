import IdleSection from '@/components/ui/IdleSection';

/** hero: first screen: headline, two buttons, the eleven-key product panel drawn in HTML/CSS (animation: scene:hero) */
export default function Hero() {
  return (
    <IdleSection id="hero" className="hero" data-8b-section="hero" aria-labelledby="hero-title">
      <div className="hero__inner wrap">
        <div className="hero__copy">
          <h1 id="hero-title" className="m-text-2 hero__title"><span className="hero__line">Eleven keys</span> <span className="hero__line">for the whole</span> <span className="hero__line">house.</span></h1>
          <p className="m-text-3 hero__caption">Tactile home controls</p>
          <p className="m-text-7 hero__lede">A palm-sized slab of soft keys for the lights, the music, the blinds and the heat. No screen to wake, no app to open. Press, and the room answers.</p>
          <div className="hero__actions">
            <a className="m-btn" href="#editions">
              <span className="m-btn__dent" aria-hidden="true" />
              <span className="m-btn__label">Pre-order · €189</span>
            </a>
            {" "}
            <a className="m-link" href="#states">Meet the keys</a>
          </div>
          <p className="m-text-8 hero__note">Ships in March. Joins the hub your home already has.</p>
        </div>
        <div className="hero__stage" aria-hidden="true">
          <div className="hero__panel">
            <div className="hero__cluster hero__pad">
              <span className="hero__diamond" />
              {" "}
              <span className="m-key hero__k-up">
                <span className="m-key__cap">
                  <span className="m-key__dent" />
                </span>
                <span className="m-key__label">
                  <svg viewBox="0 0 24 24">
                    <path d="M12 6.5 19 17H5z" />
                  </svg>
                </span>
              </span>
              {" "}
              <span className="m-key hero__k-left">
                <span className="m-key__cap">
                  <span className="m-key__dent" />
                </span>
                <span className="m-key__label">
                  <svg viewBox="0 0 24 24">
                    <path d="M6.5 12 17 5v14z" />
                  </svg>
                </span>
              </span>
              {" "}
              <span className="m-key hero__k-ok">
                <span className="m-key__cap">
                  <span className="m-key__dent" />
                </span>
                <span className="m-key__label">OK</span>
              </span>
              {" "}
              <span className="m-key hero__k-right">
                <span className="m-key__cap">
                  <span className="m-key__dent" />
                </span>
                <span className="m-key__label">
                  <svg viewBox="0 0 24 24">
                    <path d="M17.5 12 7 19V5z" />
                  </svg>
                </span>
              </span>
              {" "}
              <span className="m-key hero__k-down">
                <span className="m-key__cap">
                  <span className="m-key__dent" />
                </span>
                <span className="m-key__label">
                  <svg viewBox="0 0 24 24">
                    <path d="M12 17.5 5 7h14z" />
                  </svg>
                </span>
              </span>
              {" "}
              <span className="hero__pad-dent" />
            </div>
            <div className="hero__cluster hero__seg">
              <span className="m-well">
                {" "}
                <span className="m-key">
                  <span className="m-key__cap">
                    <span className="m-key__dent" />
                  </span>
                  <span className="m-key__label">
                    <svg viewBox="0 0 24 24">
                      <path d="M6.5 12 17 5v14z" />
                    </svg>
                  </span>
                </span>
                {" "}
                <span className="m-key">
                  <span className="m-key__cap">
                    <span className="m-key__dent" />
                  </span>
                  <span className="m-key__label">
                    <svg viewBox="0 0 24 24">
                      <path d="M17.5 12 7 19V5z" />
                    </svg>
                  </span>
                </span>
                {" "}
              </span>
              {" "}
              <span className="hero__seg-dent" />
            </div>
            <div className="hero__cluster hero__play">
              <svg className="hero__contour" viewBox="0 0 38 33" preserveAspectRatio="none">
                <path d="M 21.2 18.1 C 21.1 20.2 20.8 20.4 19.9 21.1 A 3.6 3.6 0 1 0 25 26.1 C 25.7 25.2 25.9 24.9 27.9 24.8 A 6.3 6.3 0 1 0 21.2 18.1 Z" />
              </svg>
              {" "}
              <span className="m-key hero__k-play">
                <span className="m-key__cap">
                  <span className="m-key__dent" />
                </span>
                <span className="m-key__label">
                  <svg viewBox="0 0 24 24">
                    <path d="M8 5l11 7-11 7z" />
                  </svg>
                </span>
              </span>
              {" "}
              <span className="m-key hero__k-pause">
                <span className="m-key__cap">
                  <span className="m-key__dent" />
                </span>
                <span className="m-key__label">
                  <svg viewBox="0 0 24 24">
                    <path d="M7.5 6h3v12h-3zm6 0h3v12h-3z" />
                  </svg>
                </span>
              </span>
            </div>
            <div className="hero__cluster hero__steps">
              <span className="m-well">
                {" "}
                <span className="m-key">
                  <span className="m-key__cap">
                    <span className="m-key__dent" />
                  </span>
                  <span className="m-key__label">
                    <svg viewBox="0 0 24 24">
                      <path d="M11 5h2v14h-2zM5 11h14v2H5z" />
                    </svg>
                  </span>
                </span>
                {" "}
                <span className="m-key is-on">
                  <span className="m-key__cap">
                    <span className="m-key__dent" />
                  </span>
                  <span className="m-key__label">
                    <svg viewBox="0 0 24 24">
                      <path d="M5 11h14v2H5z" />
                    </svg>
                  </span>
                </span>
                {" "}
              </span>
            </div>
          </div>
        </div>
      </div>
    </IdleSection>
  );
}
