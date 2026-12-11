import Nav from '@/components/sections/Nav';
import Hero from '@/components/sections/Hero';
import States from '@/components/sections/States';
import Modes from '@/components/sections/Modes';
import Dimmer from '@/components/sections/Dimmer';
import Quiet from '@/components/sections/Quiet';
import Chords from '@/components/sections/Chords';
import Material from '@/components/sections/Material';
import Editions from '@/components/sections/Editions';
import Faq from '@/components/sections/Faq';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <States />
        <Modes />
        <Dimmer />
        <Quiet />
        <Chords />
        <Material />
        <Editions />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
