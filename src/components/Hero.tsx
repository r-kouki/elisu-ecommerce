import { ArrowDown, Leaf } from 'lucide-react';
import { HERO } from '../constants/content';

export default function Hero() {
  const scrollToDrops = () => {
    document.getElementById('drops')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-[#004D40] via-[#00C853] to-[#B9F6CA] overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-64 h-64 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#B9F6CA] rounded-full blur-3xl"></div>
      </div>

      <div className="relative container mx-auto px-4 py-32 text-center">
        <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
          <div className="flex justify-center mb-8">
            <div className="bg-white/20 backdrop-blur-sm p-6 rounded-3xl">
              <Leaf className="w-20 h-20 text-white" />
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
            {HERO.headline}
          </h1>

          <p className="text-xl md:text-2xl text-white/90 font-medium max-w-2xl mx-auto">
            {HERO.subtext}
          </p>

          <button
            onClick={scrollToDrops}
            className="group inline-flex items-center gap-3 bg-white text-[#004D40] px-8 py-4 rounded-full font-semibold text-lg hover:bg-[#F4F7ED] transition-all duration-300 transform hover:scale-105 shadow-2xl"
          >
            {HERO.ctaText}
            <ArrowDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
          </button>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2"></div>
        </div>
      </div>
    </section>
  );
}
