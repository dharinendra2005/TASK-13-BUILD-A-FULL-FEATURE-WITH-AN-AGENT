/**
 * Local sample product dataset for the Product Search and Filtering Web Application.
 * Clearly marked as static sample data — no external backend or API is connected.
 */

export const IS_SAMPLE_DATA = true;

export const CATEGORIES = [
  'All',
  'Electronics',
  'Fashion',
  'Accessories',
  'Home Appliances',
];

export const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured (Default)' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'name-asc', label: 'Name: A to Z' },
  { value: 'name-desc', label: 'Name: Z to A' },
];

export const SAMPLE_PRODUCTS = [
  {
    id: 'prod-1',
    name: 'Aurora Wireless Headphones',
    category: 'Electronics',
    price: 149.99,
    description:
      'Active noise-canceling over-ear Bluetooth headphones with 40-hour battery life and rich spatial audio.',
    image: '/images/wireless-headphones.svg',
    imageAlt: 'Aurora Wireless Headphones product illustration',
  },
  {
    id: 'prod-2',
    name: 'KeyPulse Mechanical Keyboard',
    category: 'Electronics',
    price: 119.0,
    description:
      'Compact 75% tactile mechanical keyboard featuring hot-swappable switches and warm white backlighting.',
    image: '/images/mechanical-keyboard.svg',
    imageAlt: 'KeyPulse Mechanical Keyboard product illustration',
  },
  {
    id: 'prod-3',
    name: 'ChronoFit Smart Watch',
    category: 'Electronics',
    price: 199.5,
    description:
      'AMOLED fitness smartwatch with continuous heart-rate tracking, built-in GPS, and 7-day battery endurance.',
    image: '/images/smart-watch.svg',
    imageAlt: 'ChronoFit Smart Watch product illustration',
  },
  {
    id: 'prod-4',
    name: 'StrideLite Running Sneakers',
    category: 'Fashion',
    price: 89.95,
    description:
      'Breathable engineered-mesh running sneakers with responsive cushioned midsoles for everyday comfort.',
    image: '/images/running-sneakers.svg',
    imageAlt: 'StrideLite Running Sneakers product illustration',
  },
  {
    id: 'prod-5',
    name: 'Nordic Classic Denim Jacket',
    category: 'Fashion',
    price: 79.0,
    description:
      'Mid-weight organic cotton denim jacket tailored with brushed metal buttons and twin chest utility pockets.',
    image: '/images/denim-jacket.svg',
    imageAlt: 'Nordic Classic Denim Jacket product illustration',
  },
  {
    id: 'prod-6',
    name: 'Merino Knit Crewneck Sweater',
    category: 'Fashion',
    price: 64.5,
    description:
      'Soft, breathable merino-blend crewneck sweater crafted for versatile office and weekend layering.',
    image: '/images/knit-sweater.svg',
    imageAlt: 'Merino Knit Crewneck Sweater product illustration',
  },
  {
    id: 'prod-7',
    name: 'Voyager Leather Backpack',
    category: 'Accessories',
    price: 134.0,
    description:
      'Full-grain leather commuter backpack equipped with a padded 16-inch laptop sleeve and weather-resistant lining.',
    image: '/images/leather-backpack.svg',
    imageAlt: 'Voyager Leather Backpack product illustration',
  },
  {
    id: 'prod-8',
    name: 'Solstice Polarized Sunglasses',
    category: 'Accessories',
    price: 54.0,
    description:
      'Lightweight acetate frame sunglasses featuring UV400 polarized lenses and anti-glare coastal protection.',
    image: '/images/polarized-sunglasses.svg',
    imageAlt: 'Solstice Polarized Sunglasses product illustration',
  },
  {
    id: 'prod-9',
    name: 'Minimalist RFID Wallet',
    category: 'Accessories',
    price: 38.5,
    description:
      'Slim bifold everyday wallet built with RFID-shielding fabric and quick-access card slots.',
    image: '/images/rfid-wallet.svg',
    imageAlt: 'Minimalist RFID Wallet product illustration',
  },
  {
    id: 'prod-10',
    name: 'PureBreeze HEPA Air Purifier',
    category: 'Home Appliances',
    price: 169.0,
    description:
      'Whisper-quiet 3-stage true HEPA air purifier for bedrooms and home offices with air-quality sensor ring.',
    image: '/images/air-purifier.svg',
    imageAlt: 'PureBreeze HEPA Air Purifier product illustration',
  },
  {
    id: 'prod-11',
    name: 'BaristaPro Espresso Maker',
    category: 'Home Appliances',
    price: 249.0,
    description:
      'Compact 15-bar stainless steel espresso machine with precision steam wand for cafe-style microfoam.',
    image: '/images/espresso-maker.svg',
    imageAlt: 'BaristaPro Espresso Maker product illustration',
  },
  {
    id: 'prod-12',
    name: 'Lumina LED Desk Lamp',
    category: 'Home Appliances',
    price: 45.0,
    description:
      'Adjustable aluminum architect desk lamp with stepless brightness dimming and eye-care color temperature modes.',
    image: '/images/desk-lamp.svg',
    imageAlt: 'Lumina LED Desk Lamp product illustration',
  },
];
