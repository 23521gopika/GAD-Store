// Category color themes - White & Black with Dark Mode Support
export const categoryColors = {
  // Main department colors
  girls: {
    primary: 'hsl(0, 0%, 15%)',      // Dark gray/black
    light: 'hsl(0, 0%, 90%)',
    dark: 'hsl(0, 0%, 5%)',
  },
  kids: {
    primary: 'hsl(0, 0%, 20%)',      // Slightly lighter black
    light: 'hsl(0, 0%, 92%)',
    dark: 'hsl(0, 0%, 10%)',
  },
  
  // Category-specific colors - With vibrant accents
  bangles: {
    primary: 'hsl(40, 100%, 50%)',    // Gold
    light: 'hsl(40, 100%, 90%)',
    dark: 'hsl(40, 100%, 35%)',
  },
  hairAccessories: {
    primary: 'hsl(330, 80%, 50%)',   // Hot pink
    light: 'hsl(330, 80%, 90%)',
    dark: 'hsl(330, 80%, 35%)',
  },
  earrings: {
    primary: 'hsl(45, 100%, 50%)',   // Bright yellow
    light: 'hsl(45, 100%, 90%)',
    dark: 'hsl(45, 100%, 35%)',
  },
  teddy: {
    primary: 'hsl(15, 80%, 55%)',    // Orange
    light: 'hsl(15, 80%, 90%)',
    dark: 'hsl(15, 80%, 40%)',
  },
  softToys: {
    primary: 'hsl(20, 85%, 55%)',    // Warm orange
    light: 'hsl(20, 85%, 90%)',
    dark: 'hsl(20, 85%, 40%)',
  },
  gifts: {
    primary: 'hsl(280, 60%, 50%)',   // Purple
    light: 'hsl(280, 60%, 90%)',
    dark: 'hsl(280, 60%, 35%)',
  },
  stationery: {
    primary: 'hsl(200, 70%, 50%)',   // Cyan
    light: 'hsl(200, 70%, 90%)',
    dark: 'hsl(200, 70%, 35%)',
  },
  toys: {
    primary: 'hsl(25, 85%, 55%)',    // Orange-red
    light: 'hsl(25, 85%, 90%)',
    dark: 'hsl(25, 85%, 40%)',
  },
  puzzles: {
    primary: 'hsl(120, 60%, 50%)',   // Green
    light: 'hsl(120, 60%, 90%)',
    dark: 'hsl(120, 60%, 35%)',
  },
  dolls: {
    primary: 'hsl(330, 75%, 55%)',   // Pink
    light: 'hsl(330, 75%, 90%)',
    dark: 'hsl(330, 75%, 40%)',
  },
  toyCars: {
    primary: 'hsl(220, 80%, 55%)',   // Blue
    light: 'hsl(220, 80%, 90%)',
    dark: 'hsl(220, 80%, 40%)',
  },
  educational: {
    primary: 'hsl(180, 70%, 50%)',   // Teal
    light: 'hsl(180, 70%, 90%)',
    dark: 'hsl(180, 70%, 35%)',
  },
};

// Category definitions with icons and labels
export const girlsCategories = [
  { id: 'bangles', label: 'Bangles', icon: '💎', colorKey: 'bangles' },
  { id: 'hairAccessories', label: 'Hair Accessories', icon: '🎀', colorKey: 'hairAccessories' },
  { id: 'earrings', label: 'Earrings', icon: '✨', colorKey: 'earrings' },
  { id: 'teddy', label: 'Teddy Bears', icon: '🧸', colorKey: 'teddy' },
  { id: 'softToys', label: 'Soft Toys', icon: '🐰', colorKey: 'softToys' },
  { id: 'gifts', label: 'Gift Items', icon: '🎁', colorKey: 'gifts' },
  { id: 'stationery', label: 'Stationery', icon: '📝', colorKey: 'stationery' },
];

export const kidsCategories = [
  { id: 'toys', label: 'Toys', icon: '🎮', colorKey: 'toys' },
  { id: 'puzzles', label: 'Puzzles', icon: '🧩', colorKey: 'puzzles' },
  { id: 'dolls', label: 'Dolls', icon: '🎎', colorKey: 'dolls' },
  { id: 'toyCars', label: 'Toy Cars', icon: '🚗', colorKey: 'toyCars' },
  { id: 'educational', label: 'Educational', icon: '📚', colorKey: 'educational' },
];
