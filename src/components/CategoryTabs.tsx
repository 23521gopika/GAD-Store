// Category Tabs Component
// Click a category to filter products and change theme color

interface Category {
  id: string;
  label: string;
  icon: string;
  colorKey: string;
}

interface CategoryTabsProps {
  categories: Category[];
  activeCategory: string | null;
  onCategoryClick: (categoryId: string | null) => void;
  departmentColor: 'girls' | 'kids';
}

const CategoryTabs = ({
  categories,
  activeCategory,
  onCategoryClick,
  departmentColor,
}: CategoryTabsProps) => {
  return (
    <div className="flex flex-wrap gap-2 justify-center">
      {/* All button */}
      <button
        onClick={() => onCategoryClick(null)}
        className={`px-4 py-2 rounded-full font-semibold text-sm transition-all ${
          activeCategory === null
            ? departmentColor === 'girls'
              ? 'bg-girls text-white shadow-soft'
              : 'bg-kids text-white shadow-soft'
            : 'bg-muted text-muted-foreground hover:bg-accent'
        }`}
      >
        ✨ All
      </button>

      {/* Category buttons */}
      {categories.map((category) => (
        <button
          key={category.id}
          onClick={() => onCategoryClick(category.id)}
          className={`px-4 py-2 rounded-full font-semibold text-sm transition-all flex items-center gap-1.5 ${
            activeCategory === category.id
              ? departmentColor === 'girls'
                ? 'bg-girls text-white shadow-soft'
                : 'bg-kids text-white shadow-soft'
              : 'bg-muted text-muted-foreground hover:bg-accent'
          }`}
        >
          <span>{category.icon}</span>
          <span>{category.label}</span>
        </button>
      ))}
    </div>
  );
};

export default CategoryTabs;
