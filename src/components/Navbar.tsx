import { ShoppingBag, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <a href="/" className="text-3xl font-serif font-bold tracking-tighter text-black">
              V Inc
            </a>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-sm font-medium text-gray-900 hover:text-gray-600 transition-colors">
              New Arrivals
            </a>
            <a href="#catalogue" className="text-sm font-medium text-gray-900 hover:text-gray-600 transition-colors">
              Catalogue
            </a>
            <a href="#" className="text-sm font-medium text-gray-900 hover:text-gray-600 transition-colors">
              Brands
            </a>
          </div>

          {/* Icons */}
          <div className="hidden md:flex items-center space-x-6">
            <button className="text-gray-900 hover:text-gray-600 transition-colors">
              <ShoppingBag className="h-5 w-5" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-900 hover:text-gray-600 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 absolute w-full">
          <div className="px-4 pt-2 pb-6 space-y-1">
            <a
              href="#"
              className="block px-3 py-4 text-base font-medium text-gray-900 hover:bg-gray-50 rounded-md"
            >
              New Arrivals
            </a>
            <a
              href="#catalogue"
              className="block px-3 py-4 text-base font-medium text-gray-900 hover:bg-gray-50 rounded-md"
            >
              Catalogue
            </a>
            <a
              href="#"
              className="block px-3 py-4 text-base font-medium text-gray-900 hover:bg-gray-50 rounded-md"
            >
              Brands
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
