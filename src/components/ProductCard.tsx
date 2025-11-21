import { ShoppingCart } from 'lucide-react';
import type { Product } from '../types/database';

interface ProductCardProps {
  product: Product;
  onBuy: (product: Product) => void;
}

export default function ProductCard({ product, onBuy }: ProductCardProps) {
  const isSoldOut = product.is_sold_out;

  return (
    <div className={`group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 ${!isSoldOut && 'hover:-translate-y-2'}`}>
      {isSoldOut && (
        <div className="absolute top-4 right-4 z-10 bg-red-500 text-white px-4 py-2 rounded-full font-semibold text-sm">
          Sold Out
        </div>
      )}

      {product.badges && product.badges.length > 0 && !isSoldOut && (
        <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
          {product.badges.map((badge, index) => (
            <span
              key={index}
              className="bg-[#00C853] text-white px-3 py-1 rounded-full font-semibold text-xs"
            >
              {badge}
            </span>
          ))}
        </div>
      )}

      <div className={`aspect-square overflow-hidden bg-gray-100 ${isSoldOut && 'opacity-60'}`}>
        {product.image_url ? (
          <img
            src={product.image_url}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            <ShoppingCart className="w-24 h-24" />
          </div>
        )}
      </div>

      <div className={`p-6 ${isSoldOut && 'opacity-60'}`}>
        <h3 className="text-xl font-bold text-[#004D40] mb-2">
          {product.name}
        </h3>

        {product.description && (
          <p className="text-[#050505]/70 text-sm mb-4 line-clamp-2">
            {product.description}
          </p>
        )}

        <div className="flex items-center justify-between mb-4">
          <span className="text-2xl font-bold text-[#00C853]">
            {product.price} TND
          </span>
        </div>

        <div className="mb-4">
          <p className="text-xs text-[#050505]/60 mb-2 font-medium">Available Sizes:</p>
          <div className="flex flex-wrap gap-2">
            {product.sizes.map((size) => (
              <span
                key={size}
                className="px-3 py-1 bg-[#F4F7ED] text-[#004D40] rounded-lg text-sm font-medium"
              >
                {size}
              </span>
            ))}
          </div>
        </div>

        <button
          onClick={() => onBuy(product)}
          disabled={isSoldOut}
          className={`w-full py-3 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
            isSoldOut
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-[#00C853] text-white hover:bg-[#004D40] transform hover:scale-[1.02]'
          }`}
        >
          <ShoppingCart className="w-5 h-5" />
          {isSoldOut ? 'Sold Out' : 'Buy Now'}
        </button>
      </div>
    </div>
  );
}
