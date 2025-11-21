import Header from '../components/Header';
import Hero from '../components/Hero';
import Story from '../components/Story';
import Impact from '../components/Impact';
import Drops from '../components/Drops';
import PlantWorkshops from '../components/PlantWorkshops';
import Community from '../components/Community';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <Story />
      <Impact />
      <Drops />
      <PlantWorkshops />
      <Community />
      <Footer />
    </div>
  );
}
