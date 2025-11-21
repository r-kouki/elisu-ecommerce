import { useState, FormEvent } from 'react';
import { X, Check } from 'lucide-react';
import { supabase } from '../lib/supabase';
import type { Product } from '../types/database';
import { TUNISIAN_GOVERNORATES } from '../constants/content';

interface OrderModalProps {
  product: Product;
  onClose: () => void;
}

export default function OrderModal({ product, onClose }: OrderModalProps) {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    governorate: '',
    size: product.sizes[0] || '',
    quantity: 1,
    notes: '',
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const { error: insertError } = await supabase
        .from('orders')
        .insert({
          product_id: product.id,
          full_name: formData.fullName,
          phone: formData.phone,
          email: formData.email,
          address: formData.address,
          governorate: formData.governorate,
          size: formData.size,
          quantity: formData.quantity,
          notes: formData.notes || null,
          status: 'pending',
        });

      if (insertError) throw insertError;

      setSuccess(true);
    } catch (err) {
      console.error('Error placing order:', err);
      setError('Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const total = product.price * formData.quantity;

  if (success) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-2xl max-w-md w-full p-8 text-center">
          <div className="bg-[#00C853] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="w-10 h-10 text-white" />
          </div>

          <h3 className="text-2xl font-bold text-[#004D40] mb-4">
            Order Received!
          </h3>

          <p className="text-[#050505]/70 mb-6">
            Thank you for your order! You will receive a confirmation SMS or call soon.
            Payment will be collected upon delivery.
          </p>

          <button
            onClick={onClose}
            className="w-full bg-[#00C853] text-white py-3 rounded-xl font-semibold hover:bg-[#004D40] transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-2xl w-full my-8">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 rounded-t-2xl flex items-center justify-between">
          <h3 className="text-2xl font-bold text-[#004D40]">Complete Your Order</h3>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-6 h-6 text-[#050505]" />
          </button>
        </div>

        <div className="p-6">
          <div className="bg-[#F4F7ED] rounded-xl p-6 mb-6">
            <h4 className="font-bold text-[#004D40] mb-2">{product.name}</h4>
            <p className="text-[#050505]/70 text-sm mb-4">{product.description}</p>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold text-[#00C853]">
                {product.price} TND
              </span>
              <span className="text-sm text-[#050505]/60">per item</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-[#050505] mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#00C853] transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#050505] mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#00C853] transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#050505] mb-2">
                Email *
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-2 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#00C853] transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#050505] mb-2">
                Full Address *
              </label>
              <textarea
                required
                rows={3}
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="w-full px-4 py-2 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#00C853] transition-colors resize-none"
                placeholder="Street, building, apartment number..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#050505] mb-2">
                Governorate *
              </label>
              <select
                required
                value={formData.governorate}
                onChange={(e) => setFormData({ ...formData, governorate: e.target.value })}
                className="w-full px-4 py-2 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#00C853] transition-colors"
              >
                <option value="">Select governorate</option>
                {TUNISIAN_GOVERNORATES.map(gov => (
                  <option key={gov} value={gov}>{gov}</option>
                ))}
              </select>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-[#050505] mb-2">
                  Size *
                </label>
                <select
                  required
                  value={formData.size}
                  onChange={(e) => setFormData({ ...formData, size: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#00C853] transition-colors"
                >
                  {product.sizes.map(size => (
                    <option key={size} value={size}>{size}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#050505] mb-2">
                  Quantity *
                </label>
                <input
                  type="number"
                  min="1"
                  required
                  value={formData.quantity}
                  onChange={(e) => setFormData({ ...formData, quantity: parseInt(e.target.value) })}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#00C853] transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#050505] mb-2">
                Notes (Optional)
              </label>
              <textarea
                rows={2}
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full px-4 py-2 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#00C853] transition-colors resize-none"
                placeholder="Any special requests or delivery instructions..."
              />
            </div>

            <div className="bg-[#B9F6CA] rounded-xl p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[#050505] font-medium">Subtotal</span>
                <span className="text-[#004D40] font-semibold">{total} TND</span>
              </div>
              <div className="flex items-center justify-between text-sm text-[#050505]/70 mb-4">
                <span>Delivery</span>
                <span>Calculated at confirmation</span>
              </div>
              <div className="border-t border-[#00C853]/20 pt-4 flex items-center justify-between">
                <span className="text-lg font-bold text-[#004D40]">Total</span>
                <span className="text-2xl font-bold text-[#00C853]">{total} TND</span>
              </div>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
              <p className="text-sm text-yellow-800 font-medium">
                💵 Payment in cash on delivery only
              </p>
            </div>

            {error && (
              <p className="text-red-600 text-sm text-center">{error}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#00C853] text-white py-4 rounded-xl font-semibold hover:bg-[#004D40] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Placing Order...' : 'Place Order'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
