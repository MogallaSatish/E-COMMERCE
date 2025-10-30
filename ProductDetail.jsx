import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { Star, Plus, Minus, ShoppingCart } from 'lucide-react';

export default function ProductDetail() {
  const { slug } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [variants, setVariants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [addingToCart, setAddingToCart] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    fetchProduct();
  }, [slug]);

  useEffect(() => {
    if (selectedColor && selectedSize) {
      const variant = variants.find(
        (v) => v.color === selectedColor && v.size === selectedSize
      );
      setSelectedVariant(variant);
    } else {
      setSelectedVariant(null);
    }
  }, [selectedColor, selectedSize, variants]);

  const fetchProduct = async () => {
    setLoading(true);

    const { data: productData, error: productError } = await supabase
      .from('products')
      .select('*')
      .eq('slug', slug)
      .maybeSingle();

    if (productError || !productData) {
      setLoading(false);
      return;
    }

    const { data: variantsData, error: variantsError } = await supabase
      .from('variants')
      .select('*')
      .eq('product_id', productData.id);

    if (!variantsError && variantsData) {
      setVariants(variantsData);
      if (variantsData.length > 0) {
        setSelectedColor(variantsData[0].color);
        setSelectedSize(variantsData[0].size);
      }
    }

    setProduct(productData);
    setLoading(false);
  };

  const availableColors = [...new Set(variants.map((v) => v.color))];
  const availableSizes = [...new Set(variants.map((v) => v.size))];

  const handleAddToCart = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    if (!selectedVariant) {
      setMessage({ type: 'error', text: 'Please select color and size' });
      return;
    }

    if (selectedVariant.stock < quantity) {
      setMessage({ type: 'error', text: 'Not enough stock available' });
      return;
    }

    setAddingToCart(true);
    setMessage({ type: '', text: '' });

    try {
      const { data: existingItem } = await supabase
        .from('cart_items')
        .select('*')
        .eq('user_id', user.id)
        .eq('variant_id', selectedVariant.id)
        .maybeSingle();

      if (existingItem) {
        const { error } = await supabase
          .from('cart_items')
          .update({ quantity: existingItem.quantity + quantity })
          .eq('id', existingItem.id);

        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('cart_items')
          .insert([
            {
              user_id: user.id,
              variant_id: selectedVariant.id,
              quantity: quantity,
            },
          ]);

        if (error) throw error;
      }

      setMessage({ type: 'success', text: 'Added to cart successfully!' });
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to add to cart' });
    } finally {
      setAddingToCart(false);
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price);
  };

  const renderRating = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Star key={`full-${i}`} size={20} className="fill-yellow-400 text-yellow-400" />
      );
    }

    while (stars.length < 5) {
      stars.push(
        <Star key={`empty-${stars.length}`} size={20} className="text-gray-300" />
      );
    }

    return stars;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-xl text-gray-600">Product not found</div>
      </div>
    );
  }

  const currentPrice = selectedVariant ? selectedVariant.price : product.base_price;
  const images = product.images || [];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {message.text && (
          <div
            className={`mb-4 p-4 rounded-lg ${
              message.type === 'success'
                ? 'bg-green-50 text-green-700 border border-green-200'
                : 'bg-red-50 text-red-700 border border-red-200'
            }`}
          >
            {message.text}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 bg-white rounded-xl shadow-lg p-6">
          <div>
            <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden mb-4">
              <img
                src={images[currentImageIndex] || 'https://via.placeholder.com/600'}
                alt={product.title}
                className="w-full h-full object-cover"
              />
            </div>

            {images.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentImageIndex(idx)}
                    className={`aspect-square rounded-lg overflow-hidden border-2 ${
                      currentImageIndex === idx ? 'border-orange-500' : 'border-gray-200'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${product.title} ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.title}</h1>
              <div className="flex items-center gap-2 mb-4">
                <div className="flex">{renderRating(product.rating || 0)}</div>
                <span className="text-gray-600">({product.rating?.toFixed(1) || '0.0'})</span>
              </div>
              <p className="text-gray-600 mb-4">{product.short_desc}</p>
            </div>

            <div className="border-t pt-4">
              <p className="text-4xl font-bold text-orange-600 mb-4">
                {formatPrice(currentPrice)}
              </p>
            </div>

            {availableColors.length > 0 && (
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Color
                </label>
                <div className="flex flex-wrap gap-2">
                  {availableColors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-6 py-2 border-2 rounded-lg font-medium transition ${
                        selectedColor === color
                          ? 'border-orange-500 bg-orange-50 text-orange-700'
                          : 'border-gray-300 hover:border-gray-400'
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {availableSizes.length > 0 && (
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Size
                </label>
                <div className="flex flex-wrap gap-2">
                  {availableSizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-6 py-2 border-2 rounded-lg font-medium transition ${
                        selectedSize === size
                          ? 'border-orange-500 bg-orange-50 text-orange-700'
                          : 'border-gray-300 hover:border-gray-400'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {selectedVariant && (
              <div className="text-sm text-gray-600">
                <p>Stock: {selectedVariant.stock} units available</p>
                <p className="text-xs text-gray-500 mt-1">SKU: {selectedVariant.sku}</p>
              </div>
            )}

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Quantity
              </label>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition"
                >
                  <Minus size={20} />
                </button>
                <span className="text-xl font-semibold w-12 text-center">{quantity}</span>
                <button
                  onClick={() =>
                    setQuantity(
                      selectedVariant
                        ? Math.min(selectedVariant.stock, quantity + 1)
                        : quantity + 1
                    )
                  }
                  className="p-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition"
                >
                  <Plus size={20} />
                </button>
              </div>
            </div>

            <div className="space-y-3 pt-4">
              <button
                onClick={handleAddToCart}
                disabled={addingToCart || !selectedVariant}
                className="w-full flex items-center justify-center gap-2 bg-orange-500 text-white py-4 rounded-lg font-bold text-lg hover:bg-orange-600 transition disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
              >
                <ShoppingCart size={24} />
                {addingToCart ? 'Adding...' : 'Add to Cart'}
              </button>
            </div>

            {product.long_desc && (
              <div className="border-t pt-6">
                <h3 className="font-semibold text-lg mb-3">Product Description</h3>
                <p className="text-gray-600 leading-relaxed">{product.long_desc}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
