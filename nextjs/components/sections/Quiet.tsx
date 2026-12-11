/** quiet: short statement: no screen, no app */
export default function Quiet() {
  return (
    <section id="quiet" className="quiet" data-8b-section="quiet" aria-labelledby="quiet-title">
      <div className="quiet__inner wrap">
        <div className="quiet__lines" data-8b-items=":scope > .quiet__line">
          <h2 id="quiet-title" className="m-text-2 quiet__line">
            <span data-8b-motion="deboss">No screen to wake.</span>
            <span className="quiet__off" aria-hidden="true" data-8b-motion="contour">
              <span className="m-tick">
                <span className="m-tick__label">Off</span>
                <span className="m-tick__line" aria-hidden="true" />
              </span>
              <span className="m-key is-on">
                <span className="m-key__cap">
                  <span className="m-key__dent" />
                </span>
                <span className="m-key__label" />
              </span>
            </span>
          </h2>
          <p className="m-text-2 quiet__line">
            <span data-8b-motion="deboss">No glow at night.</span>
            <span className="quiet__off" aria-hidden="true" data-8b-motion="contour">
              <span className="m-tick">
                <span className="m-tick__label">Off</span>
                <span className="m-tick__line" aria-hidden="true" />
              </span>
              <span className="m-key is-on">
                <span className="m-key__cap">
                  <span className="m-key__dent" />
                </span>
                <span className="m-key__label" />
              </span>
            </span>
          </p>
          <p className="m-text-2 quiet__line">
            <span data-8b-motion="deboss">No app to open first.</span>
            <span className="quiet__off" aria-hidden="true" data-8b-motion="contour">
              <span className="m-tick">
                <span className="m-tick__label">Off</span>
                <span className="m-tick__line" aria-hidden="true" />
              </span>
              <span className="m-key is-on">
                <span className="m-key__cap">
                  <span className="m-key__dent" />
                </span>
                <span className="m-key__label" />
              </span>
            </span>
          </p>
        </div>
        <p className="m-text quiet__text">Hushkey keeps every decision in your fingers. The panel has no display, no standby light and no menu: the keys themselves are the interface, and they stay exactly where you left them.</p>
      </div>
    </section>
  );
}
