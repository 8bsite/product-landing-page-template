'use client';

import { useState, type ComponentProps } from 'react';

// The toggle keys of the states section: label and whether the key starts pressed.
const KEYS = [
  { label: 'Hall light', on: false },
  { label: 'Reading lamp', on: true },
  { label: 'Kitchen', on: false },
  { label: 'Blinds down', on: true },
  { label: 'Music', on: true },
  { label: 'Porch', on: false },
  { label: 'Warm floor', on: true }
];

function Key({ label, off, on, ...props }: { label: string; off: string; on: string } & ComponentProps<'button'>) {
  return (
    <button className="m-key-2" type="button" {...props}>
      <span className="m-key-2__cap" aria-hidden="true"><span className="m-key-2__dent" /></span>
      <span className="m-key-2__label">{label}</span>
      <span className="m-key-2__state" aria-hidden="true"><span className="m-key-2__off">{off}</span><span className="m-key-2__on">{on}</span></span>
    </button>
  );
}

/** A pressed key stays down until a second press lifts it; All off lifts every key. */
export default function StateKeys() {
  const [pressed, setPressed] = useState(() => KEYS.map(key => key.on));
  return (
    <ul className="states__keys" data-8b-items=":scope > li">
      {KEYS.map((key, i) => (
        <li className="states__slot" key={key.label}>
          <Key label={key.label} off="Ready" on="On" aria-pressed={pressed[i]}
            onClick={() => setPressed(all => all.map((down, j) => (j === i ? !down : down)))} />
        </li>
      ))}
      <li className="states__slot">
        <Key label="All off" off="Lifts all" on="Lifted" data-all-off="" onClick={() => setPressed(all => all.map(() => false))} />
      </li>
    </ul>
  );
}
