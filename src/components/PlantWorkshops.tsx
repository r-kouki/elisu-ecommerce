import { useEffect, useState } from 'react';
import { Droplets, Sun, Scissors, Calendar, MapPin } from 'lucide-react';
import { supabase } from '../lib/supabase';
import type { Workshop } from '../types/database';
import { PLANT_CARE } from '../constants/content';

const careIcons = [Droplets, Sun, Scissors];

export default function PlantWorkshops() {
  const [workshops, setWorkshops] = useState<Workshop[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchWorkshops();
  }, []);

  const fetchWorkshops = async () => {
    try {
      const { data, error } = await supabase
        .from('workshops')
        .select('*')
        .order('date', { ascending: true })
        .limit(3);

      if (error) throw error;
      setWorkshops(data || []);
    } catch (error) {
      console.error('Error fetching workshops:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <section id="workshops" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 mb-16">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-[#004D40] mb-6">
                {PLANT_CARE.title}
              </h2>

              <p className="text-[#050505]/70 leading-relaxed mb-8">
                {PLANT_CARE.philosophy}
              </p>

              <div className="space-y-4">
                {PLANT_CARE.steps.map((step, index) => {
                  const Icon = careIcons[index % careIcons.length];
                  return (
                    <div key={index} className="flex items-start gap-4">
                      <div className="bg-[#B9F6CA] p-2 rounded-lg flex-shrink-0">
                        <Icon className="w-5 h-5 text-[#004D40]" />
                      </div>
                      <p className="text-[#050505] pt-1">{step}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#00C853] to-[#004D40] rounded-2xl p-8 md:p-12 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>

              <div className="relative">
                <h3 className="text-3xl font-bold mb-6">
                  Every Order Includes
                </h3>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-white/20 p-3 rounded-xl flex-shrink-0">
                      <span className="text-2xl">🌱</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">Mint Plant (Na3ne3)</h4>
                      <p className="text-white/80 text-sm">
                        A living symbol of growth and renewal
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-white/20 p-3 rounded-xl flex-shrink-0">
                      <span className="text-2xl">🌍</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">Quality Soil</h4>
                      <p className="text-white/80 text-sm">
                        Everything you need to start growing
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-white/20 p-3 rounded-xl flex-shrink-0">
                      <span className="text-2xl">📖</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">Care Guide</h4>
                      <p className="text-white/80 text-sm">
                        Step-by-step instructions for success
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-[#004D40] mb-4">
                Sustainability Workshops
              </h2>
              <p className="text-lg text-[#050505]/70">
                Learn, create, and grow with our community
              </p>
            </div>

            {loading ? (
              <div className="text-center py-8">
                <p className="text-[#050505]/70">Loading workshops...</p>
              </div>
            ) : workshops.length > 0 ? (
              <div className="grid md:grid-cols-3 gap-6">
                {workshops.map(workshop => (
                  <div
                    key={workshop.id}
                    className="bg-[#F4F7ED] rounded-2xl p-6 hover:shadow-lg transition-shadow"
                  >
                    <div className={`inline-block px-3 py-1 rounded-full text-sm font-semibold mb-4 ${
                      workshop.status === 'upcoming'
                        ? 'bg-[#00C853] text-white'
                        : 'bg-gray-300 text-gray-700'
                    }`}>
                      {workshop.status === 'upcoming' ? 'Upcoming' : 'Past'}
                    </div>

                    <h3 className="text-xl font-bold text-[#004D40] mb-3">
                      {workshop.title}
                    </h3>

                    {workshop.description && (
                      <p className="text-[#050505]/70 text-sm mb-4">
                        {workshop.description}
                      </p>
                    )}

                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm text-[#050505]/70">
                        <Calendar className="w-4 h-4" />
                        <span>{formatDate(workshop.date)}</span>
                      </div>

                      <div className="flex items-center gap-2 text-sm text-[#050505]/70">
                        <MapPin className="w-4 h-4" />
                        <span>{workshop.location}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 bg-[#F4F7ED] rounded-2xl">
                <p className="text-xl text-[#004D40] mb-2">Workshops coming soon!</p>
                <p className="text-[#050505]/70">
                  Follow us on social media to stay updated
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
