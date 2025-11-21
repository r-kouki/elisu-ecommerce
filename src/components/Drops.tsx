import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import type { Drop, Product } from '../types/database';
import ProductCard from './ProductCard';
import OrderModal from './OrderModal';

export default function Drops() {
  const [activeDrops, setActiveDrops] = useState<(Drop & { products: Product[] })[]>([]);
  const [pastDrops, setPastDrops] = useState<(Drop & { products: Product[] })[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  useEffect(() => {
    fetchDrops();
  }, []);

  const fetchDrops = async () => {
    try {
      const { data: drops, error: dropsError } = await supabase
        .from('drops')
        .select('*')
        .order('drop_date', { ascending: false });

      if (dropsError) throw dropsError;

      const { data: products, error: productsError } = await supabase
        .from('products')
        .select('*');

      if (productsError) throw productsError;

      const dropsWithProducts = drops?.map(drop => ({
        ...drop,
        products: products?.filter(p => p.drop_id === drop.id) || [],
      })) || [];

      setActiveDrops(dropsWithProducts.filter(d => d.is_active));
      setPastDrops(dropsWithProducts.filter(d => !d.is_active));
    } catch (error) {
      console.error('Error fetching drops:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <section id="drops" className="py-24 bg-[#F4F7ED]">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <p className="text-[#004D40]">Loading drops...</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <section id="drops" className="py-24 bg-[#F4F7ED]">
        <div className="container mx-auto px-4">
          {activeDrops.length > 0 && (
            <div className="mb-24">
              <div className="text-center mb-12">
                <h2 className="text-4xl md:text-5xl font-bold text-[#004D40] mb-4">
                  Current Drop
                </h2>
                <p className="text-lg text-[#050505]/70">
                  Limited pieces. Get yours before they're gone.
                </p>
              </div>

              {activeDrops.map(drop => (
                <div key={drop.id} className="mb-16">
                  <div className="text-center mb-8">
                    <h3 className="text-3xl font-bold text-[#00C853] mb-2">
                      {drop.name}
                    </h3>
                    {drop.description && (
                      <p className="text-[#050505]/70">{drop.description}</p>
                    )}
                  </div>

                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {drop.products.map(product => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        onBuy={setSelectedProduct}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {pastDrops.length > 0 && (
            <div>
              <div className="text-center mb-12">
                <h2 className="text-4xl md:text-5xl font-bold text-[#004D40] mb-4">
                  Past Drops
                </h2>
                <p className="text-lg text-[#050505]/70">
                  See what you missed. Follow us to never miss a drop.
                </p>
              </div>

              {pastDrops.map(drop => (
                <div key={drop.id} className="mb-16">
                  <div className="text-center mb-8">
                    <h3 className="text-2xl font-bold text-[#004D40]/60 mb-2">
                      {drop.name}
                    </h3>
                  </div>

                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {drop.products.map(product => (
                      <ProductCard
                        key={product.id}
                        product={{ ...product, is_sold_out: true }}
                        onBuy={() => {}}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeDrops.length === 0 && pastDrops.length === 0 && (
            <div className="text-center py-16">
              <p className="text-2xl text-[#004D40] mb-4">No drops available yet.</p>
              <p className="text-[#050505]/70">Stay tuned for our upcoming collection!</p>
            </div>
          )}
        </div>
      </section>

      {selectedProduct && (
        <OrderModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </>
  );
}
