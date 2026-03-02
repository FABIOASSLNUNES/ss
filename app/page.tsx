import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Location from '@/components/Location';
import PropertyDetails from '@/components/PropertyDetails';
import GourmetBalcony from '@/components/GourmetBalcony';
import Leisure from '@/components/Leisure';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import BottomNav from '@/components/BottomNav';

export default function Home() {
  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-200 selection:bg-amber-500 selection:text-black">
      <Navbar />
      <Hero />
      <Location />
      <PropertyDetails />
      <GourmetBalcony />
      <Leisure />
      <Contact />
      <Footer />
      <BottomNav />
    </main>
  );
}
