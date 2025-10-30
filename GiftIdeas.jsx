import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import ProductCard from '../components/ProductCard';
import { Gift, Heart, Sparkles } from 'lucide-react';

export default function GiftIdeas() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchGiftIdeas();
  }, []);

  const fetchGiftIdeas = async () => {
    setLoading(true);
    // Fetch products that could be good gifts (you could add a 'gift_idea' field later)
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(12);

    if (!error && data) {
      setProducts(data);
    }
    setLoading(false);
  };

  const giftCategories = [
    { name: 'For Him', icon: '👔', description: 'Perfect gifts for men' },
    { name: 'For Her', icon: '👗', description: 'Beautiful gifts for women' },
    { name: 'For Kids', icon: '🧸', description: 'Fun gifts for children' },
    { name: 'Home & Living', icon: '🏠', description: 'Gifts for the home' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="relative bg-gradient-to-r from-pink-400 via-red-400 to-pink-500 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 py-24 md:py-32 relative z-10">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-6">
              <Gift size={48} className="text-yellow-300" />
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                Gift Ideas
              </h1>
            </div>
            <p className="text-lg md:text-xl mb-8 text-white/90">
              Find the perfect gift for your loved ones with our curated collection
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Shop by Occasion</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {giftCategories.map((category, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-lg transition">
                <div className="text-4xl mb-3">{category.icon}</div>
                <h3 className="font-semibold text-gray-900 mb-2">{category.name}</h3>
                <p className="text-sm text-gray-600">{category.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 mb-8">
          <Sparkles className="text-pink-500" size={24} />
          <h2 className="text-2xl font-bold text-gray-900">Popular Gift Items</h2>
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
            <p className="text-gray-600 text-lg">No gift ideas available</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        <div className="mt-16 bg-white rounded-lg shadow-md p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Gift Giving Made Easy</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="text-pink-600" size={32} />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Personalized Gifts</h4>
              <p className="text-gray-600">Find gifts that match their personality and interests</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Gift className="text-blue-600" size={32} />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Occasion Ready</h4>
              <p className="text-gray-600">Perfect gifts for birthdays, anniversaries, and holidays</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="text-green-600" size={32} />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Quality Guaranteed</h4>
              <p className="text-gray-600">All our gift items come with quality assurance</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
