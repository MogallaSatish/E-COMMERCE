import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-white text-xl font-bold mb-4">ShopHub</h3>
            <p className="text-sm mb-4">
              Your one-stop destination for quality fashion and lifestyle products.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-orange-500 transition">
                <Mail size={20} />
              </a>
              <a href="#" className="hover:text-orange-500 transition">
                <Phone size={20} />
              </a>
              <a href="#" className="hover:text-orange-500 transition">
                <MapPin size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Shop</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/?category=shirts" className="hover:text-orange-500 transition">Shirts</Link></li>
              <li><Link to="/?category=pants" className="hover:text-orange-500 transition">Pants</Link></li>
              <li><Link to="/?category=dresses" className="hover:text-orange-500 transition">Dresses</Link></li>
              <li><Link to="/?category=shoes" className="hover:text-orange-500 transition">Shoes</Link></li>
              <li><Link to="/?category=slippers" className="hover:text-orange-500 transition">Slippers</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Customer Service</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/orders" className="hover:text-orange-500 transition">My Orders</Link></li>
              <li><Link to="/cart" className="hover:text-orange-500 transition">Shopping Cart</Link></li>
              <li><a href="#" className="hover:text-orange-500 transition">Returns</a></li>
              <li><a href="#" className="hover:text-orange-500 transition">Shipping Info</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">About</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-orange-500 transition">About Us</a></li>
              <li><a href="#" className="hover:text-orange-500 transition">Contact</a></li>
              <li><a href="#" className="hover:text-orange-500 transition">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-orange-500 transition">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-sm text-center">
          <p>&copy; {new Date().getFullYear()} ShopHub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
