import { FC } from 'react';
import { Product } from '../data/products';
import { MessageCircle } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

const ProductCard: FC<ProductCardProps> = ({ product }) => {
  const handleBuy = () => {
    // Replace with actual business number
    const phoneNumber = "27754537800";
    const message = `Hi VInc Sneakers, I'm interested in buying *${product.title}* listed for *R${product.price}*. Is this available?`;
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="group relative flex flex-col">
      <div className="aspect-[1/1] w-full overflow-hidden bg-gray-100 rounded-sm relative">
        <img
          src={product.image}
          alt={product.title}
          className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />
      </div>

      <div className="mt-4 flex justify-between items-start">
        <div>
          <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">{product.vendor}</p>
          <h3 className="text-sm font-medium text-gray-900 line-clamp-2 min-h-[2.5rem]">
            {product.title}
          </h3>
          <p className="mt-1 text-sm font-semibold text-gray-900">
            R {product.price}
          </p>
        </div>
      </div>

      <button
        onClick={handleBuy}
        className="mt-4 w-full flex items-center justify-center gap-2 bg-black text-white px-4 py-3 text-sm font-medium uppercase tracking-wider hover:bg-gray-800 transition-colors duration-200"
      >
        <MessageCircle className="h-4 w-4" />
        Buy on WhatsApp
      </button>
    </div>
  );
};

export default ProductCard;
