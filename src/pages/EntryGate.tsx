import { useState, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Leaf } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { BRAND } from '../constants/content';

export default function EntryGate() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email && !phone) {
      setError('Please provide at least an email or phone number');
      return;
    }

    setLoading(true);

    try {
      const { error: insertError } = await supabase
        .from('leads')
        .insert({
          email: email || null,
          phone: phone || null,
          source: 'entry_gate',
        });

      if (insertError) throw insertError;

      navigate('/home');
    } catch (err) {
      console.error('Error submitting lead:', err);
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#004D40] via-[#00C853] to-[#B9F6CA] flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <div className="bg-[#F4F7ED] rounded-3xl shadow-2xl p-8 md:p-12 space-y-8">
          <div className="text-center space-y-4">
            <div className="flex justify-center">
              <div className="bg-[#00C853] p-4 rounded-full">
                <Leaf className="w-12 h-12 text-white" />
              </div>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold text-[#004D40]">
              {BRAND.name}
            </h1>

            <p className="text-lg text-[#004D40] font-medium">
              {BRAND.tagline}
            </p>

            <p className="text-xl text-[#00C853] font-semibold">
              {BRAND.subtagline}
            </p>
          </div>

          <div className="space-y-4">
            <p className="text-center text-[#050505] text-sm">
              Enter your email or phone to access future drops and exclusive offers.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  className="w-full px-4 py-3 border-2 border-[#00C853]/20 rounded-xl focus:outline-none focus:border-[#00C853] transition-colors bg-white text-[#050505]"
                />
              </div>

              <div>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone number"
                  className="w-full px-4 py-3 border-2 border-[#00C853]/20 rounded-xl focus:outline-none focus:border-[#00C853] transition-colors bg-white text-[#050505]"
                />
              </div>

              {error && (
                <p className="text-red-600 text-sm text-center">{error}</p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#00C853] hover:bg-[#004D40] text-white font-semibold py-4 rounded-xl transition-all duration-300 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                {loading ? 'Entering...' : 'Enter'}
              </button>
            </form>
          </div>

          <p className="text-xs text-center text-[#050505]/60">
            By continuing, you agree to receive updates about our drops and sustainability initiatives.
          </p>
        </div>
      </div>
    </div>
  );
}
