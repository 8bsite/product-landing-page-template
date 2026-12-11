/** modes: sticky stage: D-pad drives four room photos (Morning, Desk, Evening, Away) (animation: scene:modes) */
export default function Modes() {
  return (
    <section id="modes" className="modes" data-8b-section="modes" aria-labelledby="modes-title">
      <div className="modes__inner wrap">
        <header className="modes__head">
          <h2 id="modes-title" className="m-text-2" data-8b-motion="deboss">One pad. Four moods of the house.</h2>
          <p className="m-text">Each direction on the pad holds a whole room at once — light, sound, blinds and heat. Press it and the house turns toward you; hold OK to save the room as it is now.</p>
        </header>
        <div className="modes__track">
          <div className="modes__stage">
            <div className="modes__pad-wrap">
              <div className="modes__pad" aria-hidden="true">
                <span className="modes__diamond" />
                {" "}
                <span className="m-key modes__k-up">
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
                <span className="m-key modes__k-left">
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
                <span className="m-key modes__k-ok">
                  <span className="m-key__cap">
                    <span className="m-key__dent" />
                  </span>
                  <span className="m-key__label">OK</span>
                </span>
                {" "}
                <span className="m-key modes__k-right">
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
                <span className="m-key modes__k-down">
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
                <span className="m-text-4 modes__dir modes__dir--up">Morning</span>
                {" "}
                <span className="m-text-4 modes__dir modes__dir--right">Desk</span>
                {" "}
                <span className="m-text-4 modes__dir modes__dir--down">Evening</span>
                {" "}
                <span className="m-text-4 modes__dir modes__dir--left">Away</span>
              </div>
              <p className="m-text-8 modes__hint">Hold OK for two seconds to save a mode.</p>
            </div>
            <ol className="modes__list" data-8b-items=":scope > .modes__item" data-8b-fixed="4">
              <li className="modes__item" data-dir="up">
                <figure className="m-photo modes__photo">
                  <img src="https://images.unsplash.com/photo-1759523621990-58a409b68fad?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8bW9ybmluZyUyMGxpZ2h0JTIwYmVkcm9vbSUyMHdpbmRvdyUyMG1pbmltYWx8ZW58MXwwfHx8MTc5MTIxMDQ1OHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=590&amp;q=60" alt="Morning light coming through sheer curtains into a dim bedroom" width="1600" height="1067" loading="lazy" decoding="async" />
                </figure>
                <div className="m-surface modes__caption">
                  <span className="m-text-4">Up</span>
                  {" "}
                  <h3 className="m-text-5">Morning</h3>
                  <p className="m-text-8">Blinds rise a third, the kitchen warms up, the radio comes on low.</p>
                </div>
              </li>
              <li className="modes__item" data-dir="right">
                <figure className="m-photo modes__photo">
                  <img src="https://images.unsplash.com/photo-1601642964568-1917224f4e4d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8bWluaW1hbCUyMGRlc2slMjB3b3Jrc3BhY2UlMjBncmV5fGVufDF8MHx8fDE3OTEyMTA0NDR8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=670&amp;q=60" alt="A grey desk lamp and a cup on a white desk in low sunlight" width="1600" height="1067" loading="lazy" decoding="async" />
                </figure>
                <div className="m-surface modes__caption">
                  <span className="m-text-4">Right</span>
                  {" "}
                  <h3 className="m-text-5">Desk</h3>
                  <p className="m-text-8">Cool light on the table, the music steps aside, the hall stays dark.</p>
                </div>
              </li>
              <li className="modes__item" data-dir="down">
                <figure className="m-photo modes__photo">
                  <img src="https://images.unsplash.com/photo-1772208392358-19e96bee3a73?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8bGl2aW5nJTIwcm9vbSUyMGxhbXAlMjBldmVuaW5nfGVufDF8MHx8fDE3OTEyMTA0NDV8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=670&amp;q=60" alt="A corduroy sofa beside a floor lamp in warm evening light" width="1600" height="1067" loading="lazy" decoding="async" />
                </figure>
                <div className="m-surface modes__caption">
                  <span className="m-text-4">Down</span>
                  {" "}
                  <h3 className="m-text-5">Evening</h3>
                  <p className="m-text-8">Lamps at a third, blinds closed, warmth gathered in the sofa corner.</p>
                </div>
              </li>
              <li className="modes__item" data-dir="left">
                <figure className="m-photo modes__photo">
                  <img src="https://images.unsplash.com/photo-1787539386321-b1a220fe24b6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8ZW1wdHklMjBoYWxsd2F5JTIwZnJvbnQlMjBkb29yJTIwbWluaW1hbHxlbnwxfDB8fHwxNzkxMjEwNDQ1fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=670&amp;q=60" alt="An open white door casting a long shadow across a pale wooden floor" width="1600" height="1067" loading="lazy" decoding="async" />
                </figure>
                <div className="m-surface modes__caption">
                  <span className="m-text-4">Left</span>
                  {" "}
                  <h3 className="m-text-5">Away</h3>
                  <p className="m-text-8">Everything off but the porch, which wakes at dusk and sleeps at midnight.</p>
                </div>
              </li>
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
