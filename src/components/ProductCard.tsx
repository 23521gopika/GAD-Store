import { useState } from 'react';
import { Heart, ShoppingCart } from 'lucide-react';
import ImageSlider from './ImageSlider';
import { Button } from '@/components/ui/button';

// Product Card Component
// Easy to customize - just update styles or props

interface Product {
  id: number;
  name: string;
  department: string;
  category: string;
  price: number;
  colors: string[];
  images: string[];
  description: string;
}

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

// Color mapping for display
const colorMap: Record<string, string> = {
  gold: 'bg-yellow-500',
  'rose-gold': 'bg-rose-400',
  silver: 'bg-gray-300',
  pink: 'bg-pink-400',
  purple: 'bg-purple-400',
  blue: 'bg-blue-400',
  brown: 'bg-amber-700',
  cream: 'bg-amber-100',
  white: 'bg-white border border-border',
  gray: 'bg-gray-400',
  rainbow: 'bg-gradient-to-r from-red-400 via-yellow-400 to-blue-400',
  multicolor: 'bg-gradient-to-r from-red-400 via-green-400 to-blue-400',
  primary: 'bg-primary',
  pastel: 'bg-gradient-to-r from-pink-200 via-blue-200 to-green-200',
  green: 'bg-green-500',
  yellow: 'bg-yellow-400',
  red: 'bg-red-500',
  orange: 'bg-orange-500',
  wood: 'bg-amber-600',
};

const ProductCard = ({ product, onAddToCart }: ProductCardProps) => {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [selectedColor, setSelectedColor] = useState(product.colors[0] || '');

  // Toggle wishlist
  const handleWishlistClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
  };

  return (
    <div className="group bg-card rounded-2xl shadow-card hover:shadow-hover transition-all duration-300 overflow-hidden animate-scale-in">
      {/* Image Slider Section */}
      <div className="relative">
        <ImageSlider images={product.images} autoPlay={false} />
        
        {/* Wishlist Button */}
        <button
          onClick={handleWishlistClick}
          className={`absolute top-3 right-3 p-2 rounded-full bg-card/80 hover:bg-card transition-all shadow-soft ${
            isWishlisted ? 'pulse-heart' : ''
          }`}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart
            className={`w-5 h-5 transition-colors ${
              isWishlisted ? 'fill-primary text-primary' : 'text-muted-foreground'
            }`}
          />
        </button>

        {/* Department Badge */}
        <span
          className={`absolute top-3 left-3 px-2 py-1 rounded-full text-xs font-semibold ${
            product.department === 'girls'
              ? 'bg-girls text-white'
              : 'bg-kids text-white'
          }`}
        >
          {product.department === 'girls' ? '👧 Girls' : '🧒 Kids'}
        </span>
      </div>

      {/* Product Details */}
      <div className="p-4 space-y-3">
        {/* Product Name */}
        <h3 className="font-display font-bold text-foreground text-lg leading-tight line-clamp-2 group-hover:text-primary transition-colors">
          {product.name}
        </h3>

        {/* Price */}
        <div className="flex items-center gap-2">
          <span className="text-2xl font-bold text-primary">₹{product.price}</span>
        </div>

        {/* Available Colors */}
        {product.colors.length > 0 && (
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">Colors:</span>
            <div className="flex gap-1.5">
              {product.colors.map((color) => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`w-5 h-5 rounded-full ${colorMap[color] || 'bg-gray-200'} transition-transform ${
                    selectedColor === color
                      ? 'ring-2 ring-primary ring-offset-2 scale-110'
                      : 'hover:scale-110'
                  }`}
                  title={color}
                  aria-label={`Select ${color} color`}
                />
              ))}
            </div>
          </div>
        )}

        {/* Add to Cart Button */}
        <Button
          onClick={() => onAddToCart(product)}
          className="w-full gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-xl transition-all hover:scale-[1.02] active:scale-[0.98]"
        >
          <ShoppingCart className="w-4 h-4" />
          Add to Cart
        </Button>
      </div>
    </div>
  );
};

export default ProductCard;
