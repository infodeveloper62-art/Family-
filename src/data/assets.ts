import type { ImageCrop } from '../types';

export const STUDIO_ASSETS = {
  heroBanner: '/src/assets/images/hero_family_mart_banner_1798030522960.jpg',
  promoBanner: '/src/assets/images/promo_snacks_beverages_1798030521954.jpg',
  snacksFlatlay: '/src/assets/images/studio_snacks_chocolate_1798030522800.jpg',
  drinksDairy: '/src/assets/images/studio_drinks_dairy_1798030524344.jpg',
  pantryBakery: '/src/assets/images/studio_pantry_bakery_1798030524203.jpg',
  careHome: '/src/assets/images/studio_care_home_1798030523913.jpg',
} as const;

export const CROPS: Record<string, ImageCrop> = {
  // Snacks, Biscuits & Chocolates (studio_snacks_chocolate)
  chips: { src: STUDIO_ASSETS.snacksFlatlay, cx: 0.53, cy: 0.22, scale: 2.7, tone: '#f7f1de' },
  twists: { src: STUDIO_ASSETS.snacksFlatlay, cx: 0.23, cy: 0.44, scale: 2.9, tone: '#f5ece1' },
  cookies: { src: STUDIO_ASSETS.snacksFlatlay, cx: 0.51, cy: 0.56, scale: 3.1, tone: '#eef3f2' },
  chocolateBar: { src: STUDIO_ASSETS.snacksFlatlay, cx: 0.76, cy: 0.45, scale: 2.8, tone: '#f3ece8' },
  wafers: { src: STUDIO_ASSETS.snacksFlatlay, cx: 0.71, cy: 0.77, scale: 2.7, tone: '#f2ece7' },
  candies: { src: STUDIO_ASSETS.snacksFlatlay, cx: 0.31, cy: 0.76, scale: 2.7, tone: '#f6f0e1' },

  // Hero branded packaged goods (hero_family_mart_banner)
  heroBag: { src: STUDIO_ASSETS.heroBanner, cx: 0.71, cy: 0.48, scale: 1.5, tone: '#e2f5f0' },
  heroLays: { src: STUDIO_ASSETS.heroBanner, cx: 0.64, cy: 0.29, scale: 3.3, tone: '#f4eed9' },
  heroOreo: { src: STUDIO_ASSETS.heroBanner, cx: 0.61, cy: 0.39, scale: 3.9, tone: '#e2edf7' },
  heroDairyMilk: { src: STUDIO_ASSETS.heroBanner, cx: 0.67, cy: 0.40, scale: 4.1, tone: '#ede5f5' },
  heroCola: { src: STUDIO_ASSETS.heroBanner, cx: 0.72, cy: 0.41, scale: 4.1, tone: '#f5e2e2' },
  heroNescafe: { src: STUDIO_ASSETS.heroBanner, cx: 0.79, cy: 0.41, scale: 3.9, tone: '#f0e7e0' },
  heroCornFlakes: { src: STUDIO_ASSETS.heroBanner, cx: 0.86, cy: 0.34, scale: 3.4, tone: '#f7efd6' },

  // Promo cans (promo_snacks_beverages)
  energyCan: { src: STUDIO_ASSETS.promoBanner, cx: 0.89, cy: 0.40, scale: 3.1, tone: '#dfe6e8' },
  blueCan: { src: STUDIO_ASSETS.promoBanner, cx: 0.80, cy: 0.46, scale: 3.3, tone: '#dde6f0' },
  greenCan: { src: STUDIO_ASSETS.promoBanner, cx: 0.71, cy: 0.52, scale: 3.3, tone: '#dcece6' },

  // Drinks, Dairy, Tea/Coffee & Ice Cream (studio_drinks_dairy)
  colaGlass: { src: STUDIO_ASSETS.drinksDairy, cx: 0.14, cy: 0.59, scale: 3.1, tone: '#ede9e4' },
  waterBottle: { src: STUDIO_ASSETS.drinksDairy, cx: 0.27, cy: 0.51, scale: 3.0, tone: '#e7f2f4' },
  milkBottle: { src: STUDIO_ASSETS.drinksDairy, cx: 0.40, cy: 0.54, scale: 3.1, tone: '#f0f4f5' },
  milkCarton: { src: STUDIO_ASSETS.drinksDairy, cx: 0.54, cy: 0.48, scale: 3.0, tone: '#eef3f3' },
  coffeeJar: { src: STUDIO_ASSETS.drinksDairy, cx: 0.70, cy: 0.61, scale: 3.0, tone: '#f0e9e2' },
  teaTin: { src: STUDIO_ASSETS.drinksDairy, cx: 0.87, cy: 0.55, scale: 3.1, tone: '#e3e8f0' },
  iceCreamBar: { src: STUDIO_ASSETS.drinksDairy, cx: 0.86, cy: 0.81, scale: 3.1, tone: '#f2ece5' },

  // Pantry, Bakery, Breakfast, Oil/Spices, Sauces (studio_pantry_bakery)
  breadLoaf: { src: STUDIO_ASSETS.pantryBakery, cx: 0.18, cy: 0.62, scale: 2.7, tone: '#f5efe4' },
  cornFlakesBowl: { src: STUDIO_ASSETS.pantryBakery, cx: 0.30, cy: 0.71, scale: 3.0, tone: '#f6f0e1' },
  pastaJars: { src: STUDIO_ASSETS.pantryBakery, cx: 0.42, cy: 0.53, scale: 2.5, tone: '#f5f1e4' },
  noodlesBowl: { src: STUDIO_ASSETS.pantryBakery, cx: 0.50, cy: 0.70, scale: 3.0, tone: '#f2eee6' },
  cookingOil: { src: STUDIO_ASSETS.pantryBakery, cx: 0.58, cy: 0.54, scale: 2.7, tone: '#f5f2dc' },
  spiceJars: { src: STUDIO_ASSETS.pantryBakery, cx: 0.68, cy: 0.71, scale: 3.0, tone: '#f5ebe2' },
  ketchupBottle: { src: STUDIO_ASSETS.pantryBakery, cx: 0.78, cy: 0.60, scale: 2.8, tone: '#f5e4e2' },
  flourPouch: { src: STUDIO_ASSETS.pantryBakery, cx: 0.89, cy: 0.64, scale: 2.7, tone: '#f1eee8' },

  // Personal Care, Beauty, Baby, Cleaning, Laundry, Kitchen, Stationery, Mobile (studio_care_home)
  toothpaste: { src: STUDIO_ASSETS.careHome, cx: 0.14, cy: 0.53, scale: 2.7, tone: '#edf3f2' },
  soapBars: { src: STUDIO_ASSETS.careHome, cx: 0.25, cy: 0.71, scale: 3.0, tone: '#f2eee6' },
  shampoo: { src: STUDIO_ASSETS.careHome, cx: 0.30, cy: 0.44, scale: 2.7, tone: '#e2f2ed' },
  skincare: { src: STUDIO_ASSETS.careHome, cx: 0.41, cy: 0.41, scale: 2.7, tone: '#f0f4f4' },
  diapers: { src: STUDIO_ASSETS.careHome, cx: 0.51, cy: 0.63, scale: 2.6, tone: '#eff5f4' },
  detergent: { src: STUDIO_ASSETS.careHome, cx: 0.65, cy: 0.39, scale: 2.4, tone: '#edf2f4' },
  dishLiquid: { src: STUDIO_ASSETS.careHome, cx: 0.84, cy: 0.44, scale: 2.6, tone: '#f3f1e5' },
  notebook: { src: STUDIO_ASSETS.careHome, cx: 0.69, cy: 0.75, scale: 2.4, tone: '#f2f1ec' },
  usbCable: { src: STUDIO_ASSETS.careHome, cx: 0.88, cy: 0.79, scale: 2.9, tone: '#eaefee' },
};
