import { useState, FormEvent } from 'react';
import { Leaf, Instagram, Mail, Phone, MapPin, Send } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { BRAND } from '../constants/content';

export default function Footer() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const { error: contactError } = await supabase
        .from('contacts')
        .insert({
          name: formData.name,
          email: formData.email || null,
          phone: formData.phone || null,
          message: formData.message,
        });

      if (contactError) throw contactError;

      if (formData.email || formData.phone) {
        await supabase.from('leads').insert({
          email: formData.email || null,
          phone: formData.phone || null,
          source: 'contact_form',
        });
      }

      setSuccess(true);
      setFormData({ name: '', email: '', phone: '', message: '' });

      setTimeout(() => setSuccess(false), 5000);
    } catch (err) {
      console.error('Error submitting contact form:', err);
      setError('Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer id="contact" className="bg-[#004D40] text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-[#00C853] p-3 rounded-lg">
                  <Leaf className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-3xl font-bold">{BRAND.name}</h3>
                  <p className="text-[#B9F6CA] text-sm">{BRAND.subtagline}</p>
                </div>
              </div>

              <p className="text-white/80 mb-8 leading-relaxed">
                {BRAND.tagline}
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-[#B9F6CA]" />
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    {BRAND.email}
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-[#B9F6CA]" />
                  <span className="text-white/80">{BRAND.phone}</span>
                </div>

                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-[#B9F6CA]" />
                  <span className="text-white/80">Proudly made in {BRAND.location}</span>
                </div>

                <div className="pt-4">
                  <a
                    href={BRAND.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#00C853] hover:bg-[#B9F6CA] hover:text-[#004D40] text-white px-6 py-3 rounded-full font-semibold transition-all duration-300"
                  >
                    <Instagram className="w-5 h-5" />
                    Follow Us
                  </a>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-6">Get in Touch</h3>

              {success && (
                <div className="bg-[#00C853] text-white p-4 rounded-xl mb-4">
                  <p className="font-medium">Message sent successfully! We'll get back to you soon.</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Your Name *"
                    className="w-full px-4 py-3 bg-white/10 border-2 border-white/20 rounded-xl focus:outline-none focus:border-[#00C853] transition-colors text-white placeholder-white/60"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="Email"
                      className="w-full px-4 py-3 bg-white/10 border-2 border-white/20 rounded-xl focus:outline-none focus:border-[#00C853] transition-colors text-white placeholder-white/60"
                    />
                  </div>

                  <div>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="Phone"
                      className="w-full px-4 py-3 bg-white/10 border-2 border-white/20 rounded-xl focus:outline-none focus:border-[#00C853] transition-colors text-white placeholder-white/60"
                    />
                  </div>
                </div>

                <div>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Your Message *"
                    className="w-full px-4 py-3 bg-white/10 border-2 border-white/20 rounded-xl focus:outline-none focus:border-[#00C853] transition-colors text-white placeholder-white/60 resize-none"
                  />
                </div>

                {error && (
                  <p className="text-red-300 text-sm">{error}</p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#00C853] hover:bg-[#B9F6CA] hover:text-[#004D40] text-white font-semibold py-4 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="w-5 h-5" />
                  {loading ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 text-center">
            <p className="text-white/60 text-sm mb-4">
              100% cotton. Zero waste. Local artisans. Sustainable fashion.
            </p>
            <p className="text-white/40 text-sm">
              © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
