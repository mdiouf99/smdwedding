import EnvelopeIntro from '@/components/EnvelopeIntro';
import Hero from '@/components/Hero';
import Verse from '@/components/Verse';
import Countdown from '@/components/Countdown';
import Photo from '@/components/Photo';
import Venue from '@/components/Venue';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <EnvelopeIntro>
      <main>
        <Hero />
        <Verse />
        <Countdown />
        <Photo />
        <Venue />
        <Footer />
      </main>
    </EnvelopeIntro>
  );
}
