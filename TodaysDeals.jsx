import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import ProductCard from '../components/ProductCard';
import { Clock, Percent, Zap } from 'lucide-react';

export default function TodaysDeals() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTodaysDeals();
  }, []);

  const fetchTodaysDeals = async () => {
    setLoading(true);
    // For now, fetch recent products as "today's deals"
    // In a real app, you'd have discount fields or special deals logic
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(12);

    if (!error && data) {
      // Simulate discounts by reducing prices
      const deals = data.map(product => ({
        ...product,
        originalPrice: product.base_price,
        discountedPrice: Math.round(product.base_price * 0.8), // 20% off
        discountPercent: 20
      }));
      setProducts(deals);
    }
    setLoading(false);
  };

  const formatTime = (hours) => {
    const now = new Date();
    const endTime = new Date(now.getTime() + hours * 60 * 60 * 1000);
    return endTime.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="relative bg-gradient-to-r from-green-400 via-blue-400 to-green-500 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 py-24 md:py-32 relative z-10">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-6">
              <Zap size={48} className="text-yellow-300" />
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                Today's Deals
              </h1>
            </div>
            <p className="text-lg md:text-xl mb-8 text-white/90">
              Limited time offers on amazing products. Don't miss out!
            </p>
            <div className="flex items-center gap-2 bg-white/20 rounded-lg p-4 backdrop-blur-sm">
              <Clock size={24} />
              <div>
                <p className="font-semibold">Deal ends at {formatTime(24)}</p>
                <p className="text-sm">Hurry, limited stock available!</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex items-center gap-2 mb-8">
          <Percent className="text-green-500" size={24} />
          <h2 className="text-2xl font-bold text-gray-900">Flash Deals - Up to 50% Off</h2>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="bg-white rounded-lg shadow-md p-4 animate-pulse">
                <div className="bg-gray-200 aspect-square rounded-lg mb-4"></div>
                <div className="h-4 bg-gray-200 rounded mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-2/3"></div>
              </div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">No deals available today</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <div key={product.id} className="relative">
                <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold z-10">
                  -{product.discountPercent}%
                </div>
                <ProductCard product={{
                  ...product,
                  base_price: product.discountedPrice
                }} />
                <div className="mt-2 text-center">
                  <span className="text-sm text-gray-500 line-through">
                    ${product.originalPrice}
                  </span>
                  <span className="text-lg font-bold text-green-600 ml-2">
                    ${product.discountedPrice}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-16 bg-white rounded-lg shadow-md p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Why Shop Today's Deals?</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Percent className="text-red-600" size={32} />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Big Savings</h4>
              <p className="text-gray-600">Up to 50% off on selected items</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="text-orange-600" size={32} />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Limited Time</h4>
              <p className="text-gray-600">Deals change daily, shop now before they're gone</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="text-blue-600" size={32} />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Flash Sales</h4>
              <p className="text-gray-600">Lightning-fast deals on trending products</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
