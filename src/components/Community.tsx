import { Instagram, Quote } from 'lucide-react';
import { TESTIMONIALS, SOCIAL_POSTS, BRAND } from '../constants/content';

export default function Community() {
  return (
    <section className="py-24 bg-[#F4F7ED]">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#004D40] mb-4">
              Join Our Community
            </h2>
            <p className="text-lg text-[#050505]/70">
              See what our customers are saying and sharing
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {TESTIMONIALS.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow"
              >
                <Quote className="w-8 h-8 text-[#00C853] mb-4" />

                <p className="text-[#050505] mb-4 leading-relaxed">
                  "{testimonial.text}"
                </p>

                <p className="text-[#004D40] font-semibold">
                  — {testimonial.name}
                </p>
              </div>
            ))}
          </div>

          <div className="mb-12">
            <div className="text-center mb-8">
              <h3 className="text-3xl font-bold text-[#004D40] mb-2">
                Follow Our Journey
              </h3>
              <p className="text-[#050505]/70">
                Tag us in your photos with your ELISU pieces
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {SOCIAL_POSTS.map((post, index) => (
                <div
                  key={index}
                  className="group relative aspect-square rounded-xl overflow-hidden cursor-pointer"
                >
                  <img
                    src={post.image}
                    alt={post.caption}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <p className="text-sm font-medium">{post.caption}</p>
                    </div>
                  </div>

                  <div className="absolute top-4 right-4 bg-white/90 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                    <Instagram className="w-4 h-4 text-[#004D40]" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center">
            <a
              href={BRAND.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-gradient-to-r from-[#00C853] to-[#004D40] text-white px-8 py-4 rounded-full font-semibold text-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            >
              <Instagram className="w-6 h-6" />
              Follow us on Instagram
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
