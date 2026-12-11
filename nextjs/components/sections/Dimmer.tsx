/** dimmer: fader + plus key over one room photo (grey to colour on scroll) (animation: scene:dimmer) */
export default function Dimmer() {
  return (
    <section id="dimmer" className="dimmer" data-8b-section="dimmer" aria-labelledby="dimmer-title">
      <div className="dimmer__inner wrap">
        <header className="dimmer__head">
          <h2 id="dimmer-title" className="m-text-2" data-8b-motion="deboss">Hold plus. The light arrives slowly.</h2>
          <p className="m-text">Keep a thumb on plus and the room brightens as gently as you like — a short hold for a nudge, a long one for a sunrise. Minus does the same in reverse, down to a glow.</p>
        </header>
        <div className="dimmer__rig">
          <figure className="m-photo dimmer__photo">
            <img src="https://images.unsplash.com/photo-1773098587088-f0a3aaab48a8?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8bGl2aW5nJTIwcm9vbSUyMGxhbXAlMjBldmVuaW5nfGVufDF8MHx8fDE3OTEyMTA0NDV8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1060&amp;q=60" alt="A living room with a sofa, a reading chair and a lamp in warm evening light" width="1600" height="1067" loading="lazy" decoding="async" />
          </figure>
          <div className="dimmer__fader" aria-hidden="true">
            <span className="m-tick">
              <span className="m-tick__label">Level</span>
              <span className="m-tick__line" aria-hidden="true" />
            </span>
            {" "}
            <div className="dimmer__groove">
              <span className="dimmer__thumb" />
            </div>
            {" "}
            <span className="m-well dimmer__steps">
              <span className="m-key dimmer__plus">
                <span className="m-key__cap">
                  <span className="m-key__dent" />
                </span>
                <span className="m-key__label">
                  <svg viewBox="0 0 24 24">
                    <path d="M11 5h2v14h-2zM5 11h14v2H5z" />
                  </svg>
                </span>
              </span>
              <span className="m-key dimmer__minus">
                <span className="m-key__cap">
                  <span className="m-key__dent" />
                </span>
                <span className="m-key__label">
                  <svg viewBox="0 0 24 24">
                    <path d="M5 11h14v2H5z" />
                  </svg>
                </span>
              </span>
            </span>
          </div>
        </div>
        <ul className="dimmer__notes" data-8b-items=":scope > li">
          <li className="dimmer__note">
            <span className="m-text-4">Tap</span>
            <p className="m-text-8">One step brighter or darker, the way a dimmer should feel.</p>
          </li>
          <li className="dimmer__note">
            <span className="m-text-4">Hold</span>
            <p className="m-text-8">The longer you hold, the slower the fade: two seconds become a whole minute.</p>
          </li>
          <li className="dimmer__note">
            <span className="m-text-4">Double minus</span>
            <p className="m-text-8">Leaves a low night glow in the hall instead of darkness.</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
