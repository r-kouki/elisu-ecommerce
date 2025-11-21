import { Sprout, ShoppingBag, TrendingUp, Sparkles } from 'lucide-react';
import { STORY_STEPS, STORY_TEXT } from '../constants/content';

const icons = [ShoppingBag, Sprout, TrendingUp, Sparkles];

export default function Story() {
  return (
    <section id="story" className="py-24 bg-[#F4F7ED]">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#004D40] mb-6">
              How It Works
            </h2>
            <p className="text-lg text-[#050505]/70 max-w-2xl mx-auto leading-relaxed">
              {STORY_TEXT}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {STORY_STEPS.map((step, index) => {
              const Icon = icons[index];
              return (
                <div
                  key={index}
                  className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
                >
                  <div className="bg-gradient-to-br from-[#00C853] to-[#004D40] w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Icon className="w-8 h-8 text-white" />
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <span className="text-3xl font-bold text-[#00C853]">
                        {index + 1}
                      </span>
                      <h3 className="text-xl font-bold text-[#004D40]">
                        {step.title}
                      </h3>
                    </div>
                    <p className="text-[#050505]/70 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
