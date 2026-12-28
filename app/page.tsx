import EnvelopeIntro from '@/components/EnvelopeIntro';
import Hero from '@/components/Hero';
import Countdown from '@/components/Countdown';
import Venue from '@/components/Venue';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <EnvelopeIntro>
      <main>
        <Hero />
        <Countdown />
        <Venue />
        <Footer />
      </main>
    </EnvelopeIntro>
  );
}
