import type { CSSProperties } from 'react';

/** material: three material cards with texture photos */
export default function Material() {
  return (
    <section id="material" className="material" data-8b-section="material" aria-labelledby="material-title">
      <div className="material__inner wrap">
        <header className="material__head">
          <h2 id="material-title" className="m-text-2" data-8b-motion="deboss">Made to be found in the dark.</h2>
          <p className="m-text">Three materials, each chosen for how it feels under a thumb at two in the morning, when the panel is found by touch alone.</p>
        </header>
        <ul className="material__list" data-8b-items=":scope > li" data-8b-fixed="3">
          <li className="material__item material__item--pill">
            <span className="m-tick" data-8b-motion="contour">
              <span className="m-tick__label">Cap</span>
              <span className="m-tick__line" aria-hidden="true" />
            </span>
            {" "}
            <figure className="m-photo material__photo" data-8b-motion="rise" style={{ '--rise-delay': "0s" } as CSSProperties}>
              <img src="https://images.unsplash.com/photo-1784982090927-c47b40ccf794?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8c29mdCUyMHJ1YmJlciUyMHRleHR1cmUlMjBtYWNyb3xlbnwxfDJ8fHwxNzkxMjEwNDcwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=470&amp;q=60" alt="Soft grey material folded into deep rippling ridges" width="1600" height="1600" loading="lazy" decoding="async" />
            </figure>
            <h3 className="m-text-5">Soft-touch caps</h3>
            <p className="m-text-8">Each cap gives a little before it clicks, so a press is never a surprise and a raised key is never mistaken for a pressed one.</p>
          </li>
          <li className="material__item material__item--circle">
            <span className="m-tick" data-8b-motion="contour">
              <span className="m-tick__label">Back</span>
              <span className="m-tick__line" aria-hidden="true" />
            </span>
            {" "}
            <figure className="m-photo material__photo" data-8b-motion="rise" style={{ '--rise-delay': "0.08s" } as CSSProperties}>
              <img src="https://images.unsplash.com/photo-1602913268078-f740e8fa7ac5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8bGluZW4lMjBmYWJyaWMlMjB0ZXh0dXJlJTIwZ3JleXxlbnwxfDJ8fHwxNzkxMjEwNDY4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=410&amp;q=60" alt="A close fold of grey woven textile" width="1600" height="1600" loading="lazy" decoding="async" />
            </figure>
            <h3 className="m-text-5">Woven back</h3>
            <p className="m-text-8">A felted back holds to plaster, tile and glass without a mark, and lifts away when the room changes.</p>
          </li>
          <li className="material__item material__item--square">
            <span className="m-tick" data-8b-motion="contour">
              <span className="m-tick__label">Body</span>
              <span className="m-tick__line" aria-hidden="true" />
            </span>
            {" "}
            <figure className="m-photo material__photo" data-8b-motion="rise" style={{ '--rise-delay': "0.16s" } as CSSProperties}>
              <img src="https://images.unsplash.com/photo-1737034164563-eb7bc29da702?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8Z3JleSUyMHdvb2wlMjBmZWx0JTIwdGV4dHVyZSUyMGNsb3NlfGVufDF8Mnx8fDE3OTEyMTA0NTZ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=480&amp;q=60" alt="Fine grey speckled mineral surface" width="1600" height="1600" loading="lazy" decoding="async" />
            </figure>
            <h3 className="m-text-5">Mineral body</h3>
            <p className="m-text-8">The slab is cast with stone dust: heavy enough to stay put on a table, cool to the touch, quiet when set down.</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
