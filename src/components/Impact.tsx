import { Recycle, Users, Clock } from 'lucide-react';
import { IMPACT_FEATURES } from '../constants/content';

const icons = [Recycle, Users, Clock];

export default function Impact() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#004D40] mb-6">
              Zero-Waste, Maximum Impact
            </h2>
            <p className="text-lg text-[#050505]/70 max-w-2xl mx-auto">
              Every piece we create honors our planet, our people, and our traditions.
              Proudly made in Tunisia with love and respect.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {IMPACT_FEATURES.map((feature, index) => {
              const Icon = icons[index];
              return (
                <div
                  key={index}
                  className="relative group"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-[#00C853] to-[#004D40] rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity"></div>

                  <div className="relative bg-[#F4F7ED] rounded-2xl p-8 h-full border-2 border-transparent group-hover:border-[#00C853] transition-colors">
                    <div className="bg-gradient-to-br from-[#00C853] to-[#004D40] w-14 h-14 rounded-xl flex items-center justify-center mb-6">
                      <Icon className="w-7 h-7 text-white" />
                    </div>

                    <h3 className="text-2xl font-bold text-[#004D40] mb-4">
                      {feature.title}
                    </h3>
                    <p className="text-[#050505]/70 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-16 text-center">
            <div className="inline-block bg-[#B9F6CA] rounded-2xl px-8 py-4">
              <p className="text-[#004D40] font-semibold text-lg">
                🇹🇳 Proudly Made in Tunisia
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
