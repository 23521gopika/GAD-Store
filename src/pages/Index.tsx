import { useState, useRef } from 'react';
import Header from '@/components/Header';
import HeroBanner from '@/components/HeroBanner';
import CategoryTabs from '@/components/CategoryTabs';
import ProductCard from '@/components/ProductCard';
import Cart from '@/components/Cart';
import { girlsCategories, kidsCategories } from '@/config/theme';
import productsData from '@/data/products.json';

// Type definitions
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

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

const Index = () => {
  // State management - simple useState only
  const [activeDepartment, setActiveDepartment] = useState<'girls' | 'kids'>('girls');
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Ref for smooth scroll to products
  const productsRef = useRef<HTMLDivElement>(null);

  // Get products from JSON
  const products: Product[] = productsData.products;

  // Filter products based on department and category
  const filteredProducts = products.filter((product) => {
    const matchesDepartment = product.department === activeDepartment;
    const matchesCategory = activeCategory === null || product.category === activeCategory;
    return matchesDepartment && matchesCategory;
  });

  // Get current categories based on department
  const currentCategories = activeDepartment === 'girls' ? girlsCategories : kidsCategories;

  // Handle department change
  const handleDepartmentChange = (dept: 'girls' | 'kids') => {
    setActiveDepartment(dept);
    setActiveCategory(null); // Reset category when department changes
  };

  // Handle category click with smooth scroll
  const handleCategoryClick = (categoryId: string | null) => {
    setActiveCategory(categoryId);
    // Smooth scroll to products section
    productsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Add product to cart
  const handleAddToCart = (product: Product) => {
    setCartItems((prev) => {
      const existingItem = prev.find((item) => item.id === product.id);
      if (existingItem) {
        // Increase quantity if already in cart
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      // Add new item to cart
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          quantity: 1,
          image: product.images[0] || '/placeholder.svg',
        },
      ];
    });
  };

  // Update cart item quantity
  const handleUpdateQuantity = (id: number, quantity: number) => {
    if (quantity < 1) return;
    setCartItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity } : item))
    );
  };

  // Remove item from cart
  const handleRemoveItem = (id: number) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  // Calculate cart count
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  // Handle successful checkout
  const handleCheckoutSuccess = () => {
    setCartItems([]);
    setIsCartOpen(false);
  };

  return (
    <div className="min-h-screen bg-background playful-background">
      {/* Header */}
      <Header cartCount={cartCount} onCartClick={() => setIsCartOpen(true)} />

      {/* Hero Banner */}
      <HeroBanner
        activeDepartment={activeDepartment}
        onDepartmentChange={handleDepartmentChange}
      />

      {/* Main Content */}
      <main className="container mx-auto px-3 sm:px-4 py-6 sm:py-8">
        {/* Category Section */}
        <section className="mb-8">
          <h2 className="font-display font-bold text-xl sm:text-2xl text-center mb-6">
            {activeDepartment === 'girls' ? '👧 Girls Collection' : '🧒 Kids Collection'}
          </h2>
          <CategoryTabs
            categories={currentCategories}
            activeCategory={activeCategory}
            onCategoryClick={handleCategoryClick}
            departmentColor={activeDepartment}
          />
        </section>

        {/* Products Grid */}
        <section ref={productsRef} className="scroll-mt-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-2">
            <h3 className="font-display font-bold text-lg sm:text-xl text-foreground">
              {activeCategory
                ? currentCategories.find((c) => c.id === activeCategory)?.label || 'Products'
                : 'All Products'}
            </h3>
            <span className="text-muted-foreground text-sm">
              {filteredProducts.length} items
            </span>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="text-center py-16">
              <span className="text-6xl mb-4 block">🔍</span>
              <p className="text-xl font-semibold text-muted-foreground">
                No products found
              </p>
              <p className="text-muted-foreground mt-1">
                Try selecting a different category
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-muted py-8 mt-12">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-3">
            <span className="text-2xl">✨</span>
            <span className="font-display font-bold text-xl">GAD Store</span>
            <span className="text-2xl">✨</span>
          </div>
          <p className="text-muted-foreground text-sm">
            Girls & Kids Department • Made with 💕
          </p>
        </div>
      </footer>

      {/* Cart Sidebar */}
      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckoutSuccess={handleCheckoutSuccess}
      />
    </div>
  );
};

export default Index;
