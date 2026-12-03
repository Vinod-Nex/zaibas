import type { Product, Vendor } from '../data/mock';
import type { Locale } from './utils';

const PRODUCT_EN: Record<string, { title: string; description: string; categoryLabel: string; tags: string[] }> = {
  'p-01': {
    title: 'Butter Croissants & Cinnamon Buns Bundle',
    description: 'Freshly baked French butter croissants (4 pcs) and aromatic cardamom & cinnamon buns (2 pcs) from this morning.',
    categoryLabel: 'Bakeries',
    tags: ['Fresh', 'Last hour', 'Pastries'],
  },
  'p-02': {
    title: 'Dark Rye Sourdough Bread with Hemp Seeds',
    description: 'Traditional Lithuanian sourdough dark rye baked on sweet flag leaves, stays fresh for 5 days.',
    categoryLabel: 'Bakeries',
    tags: ['Sourdough', 'Hearty'],
  },
  'p-03': {
    title: 'French Almond Pastries (Eclairs 3 pcs)',
    description: 'Filled with vanilla mascarpone cream and topped with crisp Belgian chocolate.',
    categoryLabel: 'Bakeries',
    tags: ['Eclairs', 'Desserts'],
  },
  'p-04': {
    title: 'Royal Cepelinai with Crispy Bacon & Sour Cream',
    description: 'Two generous portions of traditional Lithuanian potato dumplings with pork filling, thick sour cream, and bacon cracklings.',
    categoryLabel: 'Restaurants',
    tags: ['Lithuanian', 'Hot meal', 'Lunch'],
  },
  'p-05': {
    title: 'Cold Beetroot Soup (Šaltibarščiai) with Fried Potatoes',
    description: 'Two servings of refreshing cold pink beetroot soup with hard-boiled eggs and crispy dill potatoes.',
    categoryLabel: 'Restaurants',
    tags: ['Šaltibarščiai', 'Classic'],
  },
  'p-06': {
    title: 'Organic Ripe Fruit & Berry Rescue Box (3 kg)',
    description: 'Mangoes, avocados, bananas, blueberries, and grapes — ideal for smoothies and healthy snacks.',
    categoryLabel: 'Groceries',
    tags: ['Zero Waste', 'Organic', 'Fruit'],
  },
  'p-07': {
    title: 'Gourmet Cheese Selection (Džiugas 24m, Brie, Gorgonzola)',
    description: 'Evening cheese platter paired with walnuts and fig jam.',
    categoryLabel: 'Groceries',
    tags: ['Cheese', 'Gourmet'],
  },
  'p-08': {
    title: 'Fresh Salad Bar & Grilled Chicken Set (2 boxes)',
    description: 'Greek feta salad and classic Caesar salad with flame-grilled chicken breast.',
    categoryLabel: 'Ready meals',
    tags: ['Salad', 'Healthy'],
  },
  'p-09': {
    title: 'Legendary Kaunas Curd Doughnuts Box (10 pcs)',
    description: 'Warm, fluffy curd-cheese doughnuts fried to an original 1960 recipe and dusted with powdered sugar.',
    categoryLabel: 'Bakeries',
    tags: ['Kaunas Icon', 'Classic Taste'],
  },
  'p-10': {
    title: 'Savory Yeast Buns with Porcini & Cabbage (6 pcs)',
    description: 'Golden oven-baked buns stuffed with wild forest porcini mushrooms and braised cabbage.',
    categoryLabel: 'Bakeries',
    tags: ['Savory', 'Vegetarian'],
  },
  'p-11': {
    title: 'Neapolitan Pizza Margherita D.O.P. (32 cm)',
    description: 'San Marzano tomato sauce, fresh Fior di Latte mozzarella, extra virgin olive oil, and sweet basil.',
    categoryLabel: 'Restaurants',
    tags: ['Wood-fired', 'Italian', 'Hot'],
  },
  'p-12': {
    title: 'Pizza with Prosciutto Cotto & Mushrooms (32 cm)',
    description: 'Baked in a 450°C wood-fired oven for 90 seconds with light, airy crust.',
    categoryLabel: 'Restaurants',
    tags: ['Pizza', 'Prosciutto'],
  },
  'p-13': {
    title: 'Homemade Mascarpone Tiramisu (2 servings)',
    description: 'Traditional Italian recipe with Savoiardi biscuits, espresso coffee, and cocoa dusting.',
    categoryLabel: 'Bakeries',
    tags: ['Tiramisu', 'Italian Dessert'],
  },
  'p-14': {
    title: 'Herb-Roasted Chicken Quarters Family Pack (4 pcs)',
    description: 'Marinated in garden herbs and oven-roasted until golden. Packed in thermal container.',
    categoryLabel: 'Ready meals',
    tags: ['Chicken', 'Ready to eat'],
  },
  'p-15': {
    title: 'Organic Lithuanian Dairy Bundle (Milk, Quark 9%, Kefir)',
    description: 'Fresh organic milk 2.5% (2L), farm curd quark 9% (400g), and traditional kefir (1L).',
    categoryLabel: 'Groceries',
    tags: ['Lithuanian Dairy', 'Organic'],
  },
};

const VENDOR_TYPE_EN: Record<Vendor['type'], string> = {
  bakery: 'Artisan Bakery',
  restaurant: 'Restaurant',
  supermarket: 'Supermarket / Deli',
  cafe: 'Cafe',
};

export function localizeProduct(p: Product, locale: Locale): Product {
  if (locale === 'lt') return p;
  const tr = PRODUCT_EN[p.id];
  if (!tr) {
    return {
      ...p,
      expiryTime: p.expiryTime.replace('Šiandien', 'Today'),
    };
  }
  return {
    ...p,
    title: tr.title,
    description: tr.description,
    categoryLabel: tr.categoryLabel,
    tags: tr.tags,
    expiryTime: p.expiryTime.replace('Šiandien', 'Today'),
  };
}

export function localizeVendor(v: Vendor, locale: Locale): Vendor {
  if (locale === 'lt') return v;
  return {
    ...v,
    typeLabel: VENDOR_TYPE_EN[v.type] || v.typeLabel,
  };
}
