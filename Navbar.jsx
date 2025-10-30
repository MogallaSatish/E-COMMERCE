import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Search, Menu, X, User, LogOut } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { signOut } from '../lib/auth';
import { supabase } from '../lib/supabase';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const { user, profile } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      fetchCartCount();
    } else {
      setCartCount(0);
    }
  }, [user]);

  const fetchCartCount = async () => {
    if (!user) return;

    const { data, error } = await supabase
      .from('cart_items')
      .select('quantity')
      .eq('user_id', user.id);

    if (!error && data) {
      const total = data.reduce((sum, item) => sum + item.quantity, 0);
      setCartCount(total);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      const params = new URLSearchParams();
      params.set('q', searchQuery);
      navigate(`/search?${params.toString()}`);
    }
  };

  const handleSignOut = async () => {
    await signOut();
    navigate('/login');
  };

  return (
    <>
      <div className="bg-orange-600 text-white py-2 px-4 text-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex gap-6">
            <Link to="/best-sellers" className="hover:text-orange-200">Best Sellers</Link>
            <Link to="/gift-ideas" className="hover:text-orange-200">Gift Ideas</Link>
            <Link to="/todays-deals" className="hover:text-orange-200">Today's Deals</Link>
          </div>
          {user && profile && (
            <div className="text-sm">Welcome, {profile.name}</div>
          )}
        </div>
      </div>

      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            <Link to="/" className="text-2xl font-bold text-orange-600">
              ShopHub
            </Link>

            <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-2xl mx-8">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for products..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
              <button
                type="submit"
                className="ml-2 px-6 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition"
              >
                <Search size={20} />
              </button>
            </form>

            <div className="flex items-center gap-4">
              {user ? (
                <>
                  <Link
                    to="/orders"
                    className="hidden sm:flex items-center gap-2 px-4 py-2 hover:bg-gray-100 rounded-lg transition"
                  >
                    <User size={20} />
                    <span className="hidden lg:inline">Orders</span>
                  </Link>
                  <button
                    onClick={handleSignOut}
                    className="hidden sm:flex items-center gap-2 px-4 py-2 hover:bg-gray-100 rounded-lg transition"
                  >
                    <LogOut size={20} />
                    <span className="hidden lg:inline">Logout</span>
                  </button>
                  <Link to="/cart" className="relative p-2 hover:bg-gray-100 rounded-lg transition">
                    <ShoppingCart size={24} />
                    {cartCount > 0 && (
                      <span className="absolute -top-1 -right-1 bg-orange-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                        {cartCount}
                      </span>
                    )}
                  </Link>
                </>
              ) : (
                <Link
                  to="/login"
                  className="px-6 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition font-semibold"
                >
                  Login
                </Link>
              )}
            </div>
          </div>

          <form onSubmit={handleSearch} className="md:hidden pb-4 flex gap-2">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search..."
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
            <button
              type="submit"
              className="px-4 bg-orange-500 text-white rounded-lg hover:bg-orange-600"
            >
              <Search size={20} />
            </button>
          </form>
        </div>
      </nav>

      {isMenuOpen && (
        <div className="lg:hidden bg-white border-b shadow-lg">
          <div className="px-4 py-2 space-y-2">
            {user ? (
              <>
                <Link
                  to="/orders"
                  onClick={() => setIsMenuOpen(false)}
                  className="block px-4 py-2 hover:bg-gray-100 rounded-lg"
                >
                  My Orders
                </Link>
                <button
                  onClick={() => {
                    handleSignOut();
                    setIsMenuOpen(false);
                  }}
                  className="w-full text-left px-4 py-2 hover:bg-gray-100 rounded-lg"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                to="/login"
                onClick={() => setIsMenuOpen(false)}
                className="block px-4 py-2 hover:bg-gray-100 rounded-lg"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      )}
    </>
  );
}
