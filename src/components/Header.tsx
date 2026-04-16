import { ShoppingCart, Heart, Sparkles, Moon, Sun, UserPlus } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// Store Header Component
// Shows logo, cart count, wishlist, and dark theme toggle

interface HeaderProps {
  cartCount: number;
  onCartClick: () => void;
}

const Header = ({ cartCount, onCartClick }: HeaderProps) => {
  const navigate = useNavigate();
  const [isDarkMode, setIsDarkMode] = useState(() => {
    // Check local storage or system preference
    const stored = localStorage.getItem('dark-mode');
    if (stored !== null) return stored === 'true';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    // Save preference and apply theme
    localStorage.setItem('dark-mode', isDarkMode.toString());
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-md border-b border-border shadow-soft dark:bg-slate-900/95 dark:border-slate-700">
      <div className="container mx-auto px-3 sm:px-4 py-2.5 sm:py-3 flex items-center justify-between gap-2 sm:gap-4">
        {/* Logo */}
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden bg-white shadow-soft border-2 border-primary/20 shrink-0">
            <img 
              src="https://img.freepik.com/premium-photo/portrait-cute-little-krishna-cartoon-character_633982-473.jpg" 
              alt="GAD Store Logo"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="min-w-0">
            <h1 className="font-display font-bold text-base sm:text-xl text-foreground dark:text-white truncate">
              GAD Store
            </h1>
            <p className="hidden sm:block text-xs text-muted-foreground dark:text-gray-400 -mt-0.5 truncate">
              Girls & Kids Department
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1 sm:gap-3 shrink-0">
          {/* Sign Up Button */}
          <button
            onClick={() => navigate('/signup')}
            className="hidden md:flex items-center gap-2 px-4 py-2 bg-primary dark:bg-white text-primary-foreground dark:text-black font-semibold rounded-lg hover:opacity-90 transition-all"
          >
            <UserPlus className="w-4 h-4" />
            <span>Sign Up</span>
          </button>

          {/* Dark Mode Toggle */}
          <button
            onClick={toggleDarkMode}
            className="p-1.5 sm:p-2 rounded-full hover:bg-accent dark:hover:bg-slate-800 transition-colors"
            aria-label="Toggle dark mode"
            title={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDarkMode ? (
              <Sun className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-500" />
            ) : (
              <Moon className="w-4 h-4 sm:w-5 sm:h-5 text-slate-600" />
            )}
          </button>

          {/* Wishlist */}
          <button
            className="p-1.5 sm:p-2 rounded-full hover:bg-accent dark:hover:bg-slate-800 transition-colors relative"
            aria-label="Wishlist"
          >
            <Heart className="w-4 h-4 sm:w-5 sm:h-5 text-primary dark:text-red-500" />
          </button>

          {/* Cart */}
          <button
            onClick={onCartClick}
            className="p-1.5 sm:p-2 rounded-full hover:bg-accent dark:hover:bg-slate-800 transition-colors relative"
            aria-label="Shopping cart"
          >
            <ShoppingCart className="w-4 h-4 sm:w-5 sm:h-5 text-primary dark:text-blue-400" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 bg-primary text-primary-foreground text-[10px] font-bold rounded-full flex items-center justify-center animate-scale-in dark:bg-blue-600">
                {cartCount > 99 ? '99+' : cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
