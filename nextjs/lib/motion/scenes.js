// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:hero
  motionKit.scene('hero', () => {
    const hero = document.getElementById('hero');
    const stage = hero.querySelector('.hero__stage');
    const states = document.getElementById('states');
    const ring = states?.querySelector('.states__slot');
    motionKit.measure(() => {
      const most = innerHeight * .26;
      let sink = most;
      if (ring) {
        const below = motionKit.box(ring).y + (parseFloat(getComputedStyle(ring, '::before').top) || 0) - motionKit.box(states).y;
        const heroBox = motionKit.box(hero), box = motionKit.box(stage);
        sink = Math.max(0, Math.min(most, heroBox.y + heroBox.h + below - (box.y + box.h) - 18));
      }
      motionKit.set(hero, { '--hero-sink': `${sink}px` });
    });
  });

  // scene-script:dimmer
  motionKit.scene('dimmer', () => {
    const rig = document.querySelector('#dimmer .dimmer__rig');
    const groove = rig.querySelector('.dimmer__groove');
    const thumb = rig.querySelector('.dimmer__thumb');
    const wide = matchMedia('(min-width: 900px)');
    motionKit.measure(() => motionKit.set(rig, {
      '--dimmer-travel': `${wide.matches ? groove.clientHeight - 16 - thumb.offsetHeight : -(groove.clientWidth - 16 - thumb.offsetWidth)}px`
    }));
  });

  // scene-script:chords
  motionKit.scene('chords', () => {
    const chords = document.getElementById('chords');
    const track = chords.querySelector('.chords__track');
    const art = chords.querySelector('.chords__art');
    const path = art.querySelector('.chords__contour path');
    const A = { x: 20, y: 15, r: 10.2 };
    const B = { x: 12.35, y: 25.51, r: 6.1 };
    let from = { ax: 0, ay: 0, bx: 0, by: 0 };
    motionKit.measure(() => {
      const em = parseFloat(getComputedStyle(art).fontSize) || 10;
      const spread = Math.min(17, innerWidth / em * .3);
      from = { ax: spread * .5, ay: -3, bx: -spread, by: -9 };
      motionKit.set(chords, { '--chords-ax': `${from.ax * em}px`, '--chords-ay': `${from.ay * em}px`, '--chords-bx': `${from.bx * em}px`, '--chords-by': `${from.by * em}px` });
    });
    const inOut = (t, power) => t < .5 ? (2 * t) ** power / 2 : 1 - (2 - 2 * t) ** power / 2;
    const f = n => Math.round(n * 100) / 100;
    const point = p => `${f(p[0])} ${f(p[1])}`;
    const circle = (c, r) => `M ${f(c[0] - r)} ${f(c[1])} a ${f(r)} ${f(r)} 0 1 0 ${f(2 * r)} 0 a ${f(r)} ${f(r)} 0 1 0 ${f(-2 * r)} 0 Z`;
    const contour = (c1, r1, c2, r2, v = .5, handle = 2.4) => {
      if (r2 > r1) return contour(c2, r2, c1, r1, v, handle);
      const d = Math.hypot(c2[0] - c1[0], c2[1] - c1[1]);
      if (d <= r1 - r2 + .05) return circle(c1, r1);
      if (d > r1 + r2 * 2.5) return `${circle(c1, r1)} ${circle(c2, r2)}`;
      const clamp = n => Math.min(1, Math.max(-1, n));
      let u1 = 0, u2 = 0;
      if (d < r1 + r2) {
        u1 = Math.acos(clamp((r1 * r1 + d * d - r2 * r2) / (2 * r1 * d)));
        u2 = Math.acos(clamp((r2 * r2 + d * d - r1 * r1) / (2 * r2 * d)));
      }
      const angle = Math.atan2(c2[1] - c1[1], c2[0] - c1[0]);
      const spread = Math.acos(clamp((r1 - r2) / d));
      const a1 = angle + u1 + (spread - u1) * v, a2 = angle - u1 - (spread - u1) * v;
      const a3 = angle + Math.PI - u2 - (Math.PI - u2 - spread) * v, a4 = angle - Math.PI + u2 + (Math.PI - u2 - spread) * v;
      const at = (c, a, r) => [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)];
      const p1 = at(c1, a1, r1), p2 = at(c1, a2, r1), p3 = at(c2, a3, r2), p4 = at(c2, a4, r2);
      const k = Math.min(v * handle, Math.hypot(p1[0] - p3[0], p1[1] - p3[1]) / (r1 + r2)) * Math.min(1, d * 2 / (r1 + r2));
      const h1 = at(p1, a1 - Math.PI / 2, r1 * k), h2 = at(p2, a2 + Math.PI / 2, r1 * k);
      const h3 = at(p3, a3 + Math.PI / 2, r2 * k), h4 = at(p4, a4 - Math.PI / 2, r2 * k);
      return `M ${point(p1)} C ${point(h1)} ${point(h3)} ${point(p3)} A ${f(r2)} ${f(r2)} 0 ${d > r1 ? 1 : 0} 0 ${point(p4)} C ${point(h4)} ${point(h2)} ${point(p2)} A ${f(r1)} ${f(r1)} 0 1 0 ${point(p1)} Z`;
    };
    motionKit.track(track, 'top 0%', 'bottom 100%', progress => {
      const t = Math.min(1, progress / .72);
      const a = 1 - inOut(t, 2), b = 1 - inOut(t, 3);
      path.setAttribute('d', contour([A.x + from.ax * a, A.y + from.ay * a], A.r, [B.x + from.bx * b, B.y + from.by * b], B.r));
    });
  });

  // scene-script:faq
  motionKit.scene('faq', () => {
    const faq = document.getElementById('faq');
    const editions = document.getElementById('editions');
    const key = editions?.querySelector('.editions__key');
    motionKit.measure(() => {
      const box = motionKit.box(faq);
      let x = box.w / 2, reach = 0, r0 = 40;
      if (key) {
        const k = motionKit.box(key), e = motionKit.box(editions);
        x = k.x + k.w / 2 - e.x;
        reach = Math.max(0, e.y + e.h - (k.y + k.h / 2));
        r0 = k.w * .42;
      }
      const far = Math.max(x, box.w - x);
      motionKit.set(faq, {
        '--faq-x': `${x}px`, '--faq-reach': `${reach}px`, '--faq-r0': `${r0}px`, '--faq-mid': `${far * 1.08}px`,
        '--faq-r1': `${Math.hypot(far, reach + box.h) + 2}px`, '--faq-split': Math.min(.34, Math.max(.1, faq.clientWidth / 3600))
      });
    });
  });
}
