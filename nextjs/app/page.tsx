import A from '@/components/sections/A';
import Nav from '@/components/sections/Nav';
import Hero from '@/components/sections/Hero';
import Listen from '@/components/sections/Listen';
import Calls from '@/components/sections/Calls';
import Tune from '@/components/sections/Tune';
import Rooms from '@/components/sections/Rooms';
import Voices from '@/components/sections/Voices';
import Setup from '@/components/sections/Setup';
import Faq from '@/components/sections/Faq';
import Start from '@/components/sections/Start';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <A />
      <Nav />
      <main id="main">
        <Hero />
        <Listen />
        <Calls />
        <Tune />
        <Rooms />
        <Voices />
        <Setup />
        <Faq />
        <Start />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
