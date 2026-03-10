import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Specialty from '../components/Specialty';
import MenuSection from '../components/MenuSection';
import Features from '../components/Features';
import Chefs from '../components/Chefs';
import Reservation from '../components/Reservation';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Navbar />
      <Hero />
      <Specialty />
      <MenuSection />
      <Features />
      <Chefs />
      <Reservation />
      <Footer />
    </main>
  );
}
