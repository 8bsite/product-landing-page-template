import StateKeys from '@/components/ui/StateKeys';

/** states: keyboard of eight toggle keys (Up is ready / Down is on) (animation: scene:states) */
export default function States() {
  return (
    <section id="states" className="states" data-8b-section="states" aria-labelledby="states-title">
      <div className="states__inner wrap">
        <header className="states__head">
          <h2 id="states-title" className="m-text-2" data-8b-motion="deboss">Up is ready. Down is on.</h2>
          <p className="m-text">Every Hushkey key has two positions you can feel in the dark. Raised waits for you; pressed is running. Your thumb reads the panel before your eyes do — try the keys.</p>
          <p className="m-text-8">A pressed key stays down until a second press lifts it. All off lifts everything at once.</p>
        </header>
        <StateKeys />
      </div>
    </section>
  );
}
