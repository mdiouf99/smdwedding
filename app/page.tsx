import EnvelopeIntro from '@/components/EnvelopeIntro';
import Hero from '@/components/Hero';
import Verse from '@/components/Verse';
import Countdown from '@/components/Countdown';
import Venue from '@/components/Venue';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <EnvelopeIntro>
      <main>
        <Hero />
        <Verse />
        <Countdown />
        <Venue />
        <Footer />
      </main>
    </EnvelopeIntro>
  );
}
