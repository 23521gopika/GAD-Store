import { Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import { girlsCategories, kidsCategories } from '@/config/theme';

// Hero Banner Component
// Colorful animated header for the store with image slideshow

interface HeroBannerProps {
  activeDepartment: 'girls' | 'kids';
  onDepartmentChange: (dept: 'girls' | 'kids') => void;
}

const HeroBanner = ({ activeDepartment, onDepartmentChange }: HeroBannerProps) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Slideshow images for different departments
  const slideShowImages = {
    girls: [
      "https://isadoralife.com/cdn/shop/files/sale_banners_cf9b014b-75e0-4f06-b23f-13da70f63e8b.png?v=1775554713&width=1680",
      "https://static.vecteezy.com/system/resources/previews/002/006/605/non_2x/paper-art-shopping-online-on-smartphone-and-new-buy-sale-promotion-pink-backgroud-for-banner-market-ecommerce-free-vector.jpg?odnHeight=117&odnWidth=117&odnBg=FFFFFF",
      "https://img.freepik.com/free-photo/young-asian-woman-sunglasses-going-shopping-holding-bags-from-malls-stores-smiling-standi_1258-156864.jpg?semt=ais_hybrid&w=740&q=80",
    ],
    kids: [
      "https://isadoralife.com/cdn/shop/files/sale_banners_cf9b014b-75e0-4f06-b23f-13da70f63e8b.png?v=1775554713&width=1680",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxiB1sZt70FoRN1tZWl5ovl58itXVcDENxQQ&s",
      "https://img.freepik.com/premium-psd/children-s-day-banner-3d-render-marketing-campaign-brazil-portuguese_364106-570.jpg",
      "https://s3.envato.com/files/488142350/Preview%20-%20Toys%20Time.__large_preview.png",
    ],
  };

  const images = slideShowImages[activeDepartment];
  const categories = activeDepartment === 'girls' ? girlsCategories : kidsCategories;

  // Auto-rotate slideshow
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [images.length]);

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % images.length);
  };

  return (
    <div className="relative overflow-hidden">
      {/* Slideshow Container */}
      <div className="relative h-56 sm:h-72 md:h-96 overflow-hidden rounded-xl sm:rounded-2xl mx-3 sm:mx-4 mt-3 sm:mt-4 mb-6 sm:mb-8">
        {/* Slides */}
        {images.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={image}
              alt={`Slide ${index + 1}`}
              className="w-full h-full object-cover"
            />
            {/* Dark overlay */}
            <div className="absolute inset-0 bg-black/30" />
          </div>
        ))}

        {/* Navigation Buttons */}
        <button
          onClick={handlePrevSlide}
          className="hidden sm:block absolute left-3 md:left-4 top-1/2 -translate-y-1/2 z-20 bg-white/80 hover:bg-white p-1.5 md:p-2 rounded-full transition-all"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-5 h-5 md:w-6 md:h-6 text-black" />
        </button>
        <button
          onClick={handleNextSlide}
          className="hidden sm:block absolute right-3 md:right-4 top-1/2 -translate-y-1/2 z-20 bg-white/80 hover:bg-white p-1.5 md:p-2 rounded-full transition-all"
          aria-label="Next slide"
        >
          <ChevronRight className="w-5 h-5 md:w-6 md:h-6 text-black" />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-1.5 sm:gap-2">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-2.5 sm:h-3 rounded-full transition-all ${
                index === currentSlide ? 'bg-white w-7 sm:w-8' : 'bg-white/60 w-2.5 sm:w-3'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Content Overlay */}
        <div className="absolute inset-0 flex items-center justify-center z-10">
          <div className="text-center px-4 max-w-xl mx-auto">
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-white drop-shadow-lg mb-2 sm:mb-4 leading-tight">
              {activeDepartment === 'girls' ? '👧 Girls Collection' : '🧒 Kids Collection'}
            </h2>
            <p className="text-sm sm:text-base text-white/90 drop-shadow-md">Explore amazing products</p>
          </div>
        </div>
      </div>

      {/* Gradient Background */}
      <div className="gradient-hero py-10 sm:py-14 px-4">
        {/* Floating Decorations */}
        <div className="absolute inset-0 pointer-events-none opacity-70">
          <div className="absolute -top-10 -left-10 w-40 h-40 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute top-10 right-4 w-32 h-32 rounded-3xl bg-white/12 rotate-6" />
          <div className="absolute bottom-6 left-10 w-28 h-28 rounded-3xl bg-black/5 backdrop-blur-sm border border-white/15" />
        </div>

        {/* Content */}
        <div className="relative z-10 text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-black/10 backdrop-blur-sm rounded-full mb-4">
            <Sparkles className="w-4 h-4 text-teal-100" />
            <span className="text-white text-xs sm:text-sm font-medium">Seasonal Kids Collection</span>
          </div>
          
          <h1 className="font-display text-2xl sm:text-4xl md:text-5xl font-bold text-white mb-3 drop-shadow-lg leading-tight">
            Playful Styles for Everyday Adventures
          </h1>
          
          <p className="text-white/90 text-sm sm:text-lg mb-7 sm:mb-8">
            Curated looks, toys, and gifts that keep little ones smiling all day long.
          </p>

          {/* Category Buttons */}
          <div className="mb-6">
            <h3 className="text-white font-semibold mb-4 text-sm sm:text-base">Browse by Category:</h3>
            <div className="flex flex-wrap gap-3 justify-center">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-3 sm:px-4 py-2 rounded-full font-semibold text-xs sm:text-sm whitespace-nowrap transition-all transform hover:scale-105 ${
                    selectedCategory === category.id
                      ? 'bg-white text-primary shadow-lg'
                      : 'bg-white/20 text-white hover:bg-white/30 backdrop-blur-sm'
                  }`}
                >
                  <span className="mr-2">{category.icon}</span>
                  {category.label}
                </button>
              ))}
            </div>
          </div>

          {/* Department Toggle */}
          <div className="inline-flex w-full max-w-xs sm:max-w-none sm:w-auto p-1.5 bg-white/20 backdrop-blur-sm rounded-full">
            <button
              onClick={() => onDepartmentChange('girls')}
              className={`flex-1 sm:flex-none justify-center px-3 sm:px-6 py-2 sm:py-2.5 rounded-full font-bold text-xs sm:text-sm transition-all flex items-center gap-1.5 sm:gap-2 ${
                activeDepartment === 'girls'
                  ? 'bg-white text-primary shadow-soft'
                  : 'text-white hover:bg-white/10'
              }`}
            >
              <span>👧</span>
              <span>Girls</span>
            </button>
            <button
              onClick={() => onDepartmentChange('kids')}
              className={`flex-1 sm:flex-none justify-center px-3 sm:px-6 py-2 sm:py-2.5 rounded-full font-bold text-xs sm:text-sm transition-all flex items-center gap-1.5 sm:gap-2 ${
                activeDepartment === 'kids'
                  ? 'bg-white text-secondary shadow-soft'
                  : 'text-white hover:bg-white/10'
              }`}
            >
              <span>🧒</span>
              <span>Kids</span>
            </button>
          </div>
        </div>
      </div>

      {/* Wave Bottom */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path
            d="M0 60V30C240 50 480 10 720 30C960 50 1200 10 1440 30V60H0Z"
            fill="hsl(var(--background))"
          />
        </svg>
      </div>
    </div>
  );
};

export default HeroBanner;
