import type { CSSProperties } from 'react';

/** faq: questions and answers (native <details>) (animation: scene:faq) */
export default function Faq() {
  return (
    <section id="faq" className="faq" data-8b-section="faq" aria-labelledby="faq-title">
      <div className="faq__flood" aria-hidden="true" />
      <div className="faq__inner wrap">
        <header className="faq__head">
          <h2 id="faq-title" className="m-text-6" data-8b-motion="deboss">Before you press order.</h2>
          <p className="m-text-9">Short answers to what people ask the studio most. Anything else, ask a person below.</p>
        </header>
        <div className="faq__list" data-8b-items=":scope > details">
          <details className="faq__item" data-8b-motion="rise" style={{ '--rise-delay': "0s" } as CSSProperties}>
            <summary>
              <span>Does Hushkey need its own hub?</span>
              <span className="m-key-3" aria-hidden="true">
                <span className="m-key-3__cap">
                  <span className="m-key-3__dent" />
                </span>
                <span className="m-key-3__label">
                  <svg className="is-plus" viewBox="0 0 24 24">
                    <path d="M11 5h2v14h-2zM5 11h14v2H5z" />
                  </svg>
                  <svg className="is-minus" viewBox="0 0 24 24">
                    <path d="M5 11h14v2H5z" />
                  </svg>
                </span>
              </span>
            </summary>
            <p className="m-text">No. It joins the hub your home already has over the open smart-home standards, and it keeps working on its own when the internet drops.</p>
          </details>
          <details className="faq__item" data-8b-motion="rise" style={{ '--rise-delay': "0.08s" } as CSSProperties}>
            <summary>
              <span>How long does the battery last?</span>
              <span className="m-key-3" aria-hidden="true">
                <span className="m-key-3__cap">
                  <span className="m-key-3__dent" />
                </span>
                <span className="m-key-3__label">
                  <svg className="is-plus" viewBox="0 0 24 24">
                    <path d="M11 5h2v14h-2zM5 11h14v2H5z" />
                  </svg>
                  <svg className="is-minus" viewBox="0 0 24 24">
                    <path d="M5 11h14v2H5z" />
                  </svg>
                </span>
              </span>
            </summary>
            <p className="m-text">About two years of everyday pressing. It charges over USB-C in an afternoon, and the keys keep their positions while it does.</p>
          </details>
          <details className="faq__item" data-8b-motion="rise" style={{ '--rise-delay': "0.16s" } as CSSProperties}>
            <summary>
              <span>Can I change what each key does?</span>
              <span className="m-key-3" aria-hidden="true">
                <span className="m-key-3__cap">
                  <span className="m-key-3__dent" />
                </span>
                <span className="m-key-3__label">
                  <svg className="is-plus" viewBox="0 0 24 24">
                    <path d="M11 5h2v14h-2zM5 11h14v2H5z" />
                  </svg>
                  <svg className="is-minus" viewBox="0 0 24 24">
                    <path d="M5 11h14v2H5z" />
                  </svg>
                </span>
              </span>
            </summary>
            <p className="m-text">Yes, once, on a setup page on your phone. After that the panel works without the app — that is rather the point.</p>
          </details>
          <details className="faq__item" data-8b-motion="rise" style={{ '--rise-delay': "0s" } as CSSProperties}>
            <summary>
              <span>How do chords work?</span>
              <span className="m-key-3" aria-hidden="true">
                <span className="m-key-3__cap">
                  <span className="m-key-3__dent" />
                </span>
                <span className="m-key-3__label">
                  <svg className="is-plus" viewBox="0 0 24 24">
                    <path d="M11 5h2v14h-2zM5 11h14v2H5z" />
                  </svg>
                  <svg className="is-minus" viewBox="0 0 24 24">
                    <path d="M5 11h14v2H5z" />
                  </svg>
                </span>
              </span>
            </summary>
            <p className="m-text">Hold any two keys for a second and Hushkey saves what the room is doing as a chord. Press the same pair again and the room returns to it.</p>
          </details>
          <details className="faq__item" data-8b-motion="rise" style={{ '--rise-delay': "0.08s" } as CSSProperties}>
            <summary>
              <span>How does it mount?</span>
              <span className="m-key-3" aria-hidden="true">
                <span className="m-key-3__cap">
                  <span className="m-key-3__dent" />
                </span>
                <span className="m-key-3__label">
                  <svg className="is-plus" viewBox="0 0 24 24">
                    <path d="M11 5h2v14h-2zM5 11h14v2H5z" />
                  </svg>
                  <svg className="is-minus" viewBox="0 0 24 24">
                    <path d="M5 11h14v2H5z" />
                  </svg>
                </span>
              </span>
            </summary>
            <p className="m-text">The woven back holds to smooth walls, glass and tile. Lift from the bottom edge to move it: no screws, no marks, no adhesive.</p>
          </details>
          <details className="faq__item" data-8b-motion="rise" style={{ '--rise-delay': "0.16s" } as CSSProperties}>
            <summary>
              <span>When does it ship?</span>
              <span className="m-key-3" aria-hidden="true">
                <span className="m-key-3__cap">
                  <span className="m-key-3__dent" />
                </span>
                <span className="m-key-3__label">
                  <svg className="is-plus" viewBox="0 0 24 24">
                    <path d="M11 5h2v14h-2zM5 11h14v2H5z" />
                  </svg>
                  <svg className="is-minus" viewBox="0 0 24 24">
                    <path d="M5 11h14v2H5z" />
                  </svg>
                </span>
              </span>
            </summary>
            <p className="m-text">The first Chalk and Graphite panels ship in March. Pre-orders are charged only when your panel leaves the studio.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
