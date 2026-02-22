import { MessageCircle, Phone } from 'lucide-react';

const WHATSAPP_NUMBER = "27754537800";

export default function Footer() {
  const waLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi VInc Sneakers! I'd like to enquire about your sneaker collection.")}`;

  return (
    <footer className="bg-black text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <h3 className="text-2xl font-serif font-bold mb-6">V Inc</h3>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Premium footwear for the discerning individual.
              We source the rarest and most sought-after sneakers.
            </p>
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 px-5 py-3 rounded-sm text-sm font-semibold"
              style={{ background: '#25D366', color: 'white' }}
            >
              <MessageCircle size={16} />
              Order via WhatsApp
            </a>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-6">Customer Service</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li>
                <a href={waLink} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors flex items-center gap-2">
                  <Phone size={13} /> Contact Us on WhatsApp
                </a>
              </li>
              <li><a href="#" className="hover:text-white transition-colors">Shipping &amp; Returns</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Sizing Guide</a></li>
              <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-6">Connect</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li>
                <a href={waLink} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors flex items-center gap-2">
                  <MessageCircle size={13} /> WhatsApp Business
                </a>
              </li>
              <li><a href="#" className="hover:text-white transition-colors">Instagram</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Facebook</a></li>
            </ul>
            <div className="mt-6 text-xs text-gray-600">
              <p>WhatsApp: +27 75 453 7800</p>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} VInc Sneakers. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Designed with precision.</p>
        </div>
      </div>
    </footer>
  );
}
