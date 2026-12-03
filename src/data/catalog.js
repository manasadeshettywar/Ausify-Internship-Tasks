import heroEditorialImg from '../assets/images/hero-editorial.jpg'
import promoEditorialImg from '../assets/images/promo-editorial.jpg'
import catFashionImg from '../assets/images/cat-fashion.jpg'
import catFootwearImg from '../assets/images/cat-footwear.jpg'
import catAccessoriesImg from '../assets/images/cat-accessories.jpg'
import catElectronicsImg from '../assets/images/cat-electronics.jpg'
import prodCoatImg from '../assets/images/prod-coat.jpg'
import prodSneakerImg from '../assets/images/prod-sneaker.jpg'
import prodWatchImg from '../assets/images/prod-watch.jpg'
import prodHeadphonesImg from '../assets/images/prod-headphones.jpg'
import prodKnitImg from '../assets/images/prod-knit.jpg'
import prodLoaferImg from '../assets/images/prod-loafer.jpg'
import prodCrossbodyImg from '../assets/images/prod-crossbody.jpg'
import prodSpeakerImg from '../assets/images/prod-speaker.jpg'

export const EDITORIAL_IMAGES = {
  hero: heroEditorialImg,
  promo: promoEditorialImg,
}

export const CATEGORIES = [
  {
    id: 'fashion',
    name: 'Fashion',
    count: '28 curated pieces',
    image: catFashionImg,
    to: '/shop?category=fashion',
  },
  {
    id: 'footwear',
    name: 'Footwear',
    count: '16 silhouettes',
    image: catFootwearImg,
    to: '/shop?category=footwear',
  },
  {
    id: 'accessories',
    name: 'Accessories',
    count: '22 everyday objects',
    image: catAccessoriesImg,
    to: '/shop?category=accessories',
  },
  {
    id: 'electronics',
    name: 'Electronics',
    count: '12 acoustic & tech essentials',
    image: catElectronicsImg,
    to: '/shop?category=electronics',
  },
]

export const TRENDING_PRODUCTS = [
  {
    id: 'double-faced-wool-overcoat',
    name: 'Double-Faced Wool Overcoat',
    category: 'Fashion',
    price: 340,
    originalPrice: 425,
    discountLabel: '20% OFF',
    image: prodCoatImg,
    description:
      'Cut in a relaxed architectural silhouette from double-faced virgin wool, this tailored overcoat drapes effortlessly over knitwear and suiting with clean notched lapels and concealed horn buttons.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Charcoal', 'Warm Camel', 'Obsidian'],
    highlights: [
      '100% double-faced virgin wool',
      'Hand-finished seams and unlined drape',
      'Deep welt pockets and interior chest pocket',
    ],
  },
  {
    id: 'atelier-leather-court-sneaker',
    name: 'Atelier Leather Court Sneaker',
    category: 'Footwear',
    price: 195,
    originalPrice: 245,
    discountLabel: '20% OFF',
    image: prodSneakerImg,
    description:
      'Low-profile everyday court sneakers crafted in Italy from supple full-grain calfskin and tonal suede panels, anchored by a cushioned natural rubber cupsole.',
    sizes: ['EU 39', 'EU 40', 'EU 41', 'EU 42', 'EU 43', 'EU 44'],
    colors: ['Cream / Stone', 'Chalk White'],
    highlights: [
      'Full-grain Italian calfskin & suede upper',
      'Breathable leather-lined footbed',
      'Stitched low-profile rubber cupsole',
    ],
  },
  {
    id: 'solis-brushed-gold-watch',
    name: 'Solis Brushed Gold Watch',
    category: 'Accessories',
    price: 260,
    originalPrice: 310,
    discountLabel: '16% OFF',
    image: prodWatchImg,
    description:
      'A refined 38mm minimalist dress timepiece pairing a brushed warm-gold stainless steel case and sunray ivory dial with a vegetable-tanned black calfskin strap.',
    colors: ['Brushed Gold / Black', 'Brushed Gold / Espresso'],
    highlights: [
      '38mm brushed 316L stainless steel case',
      'Scratch-resistant sapphire crystal',
      '5 ATM water resistance & quick-release strap',
    ],
  },
  {
    id: 'aether-anc-wireless-headphones',
    name: 'Aether ANC Wireless Headphones',
    category: 'Electronics',
    price: 299,
    originalPrice: 360,
    discountLabel: '17% OFF',
    image: prodHeadphonesImg,
    description:
      'Precision-tuned over-ear acoustic headphones featuring hybrid active noise cancellation, anodized champagne-gold yokes, and memory-foam lambskin ear cushions for all-day focus.',
    colors: ['Matte Black / Champagne', 'Warm Stone / Silver'],
    highlights: [
      'Up to 38 hours wireless playback with ANC',
      'Custom 40mm beryllium-coated drivers',
      'USB-C fast charge & multipoint Bluetooth 5.4',
    ],
  },
]

export const NEW_ARRIVALS = [
  {
    id: 'merino-cashmere-ribbed-knit',
    name: 'Merino Cashmere Ribbed Knit',
    category: 'Fashion',
    price: 165,
    originalPrice: 195,
    discountLabel: 'NEW · 15% OFF',
    isNew: true,
    image: prodKnitImg,
    description:
      'Knitted in a tactile 7-gauge vertical rib from extra-fine merino wool blended with Grade-A cashmere for breathable warmth and soft structure.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Oatmeal', 'Heather Grey', 'Espresso'],
    highlights: [
      '85% extra-fine merino wool, 15% cashmere',
      'Linked crew neckline and articulated raglan sleeves',
      'Pre-washed for a soft, pill-resistant handfeel',
    ],
  },
  {
    id: 'espresso-suede-penny-loafer',
    name: 'Espresso Suede Penny Loafer',
    category: 'Footwear',
    price: 220,
    originalPrice: 260,
    discountLabel: 'NEW · 15% OFF',
    isNew: true,
    image: prodLoaferImg,
    description:
      'Unlined apron-toe penny loafers sculpted on a balanced modern last in water-repellent Italian suede with a flexible Blake-stitched leather sole.',
    sizes: ['EU 39', 'EU 40', 'EU 41', 'EU 42', 'EU 43', 'EU 44'],
    colors: ['Espresso Suede', 'Sandstone Suede'],
    highlights: [
      'Water-repellent Italian split suede',
      'Blake-stitched leather outsole with rubber heel tap',
      'Soft unlined vamp that molds to your stride',
    ],
  },
  {
    id: 'monolith-leather-crossbody',
    name: 'Monolith Leather Crossbody',
    category: 'Accessories',
    price: 245,
    originalPrice: 290,
    discountLabel: 'NEW · 16% OFF',
    isNew: true,
    image: prodCrossbodyImg,
    description:
      'Structured everyday crossbody bag in smooth vegetable-tanned saddle leather, finished with a minimalist brushed-gold clasp and adjustable shoulder strap.',
    colors: ['Cognac Tan', 'Matte Black'],
    highlights: [
      'Full-grain vegetable-tanned Italian leather',
      'Suede-lined interior with zip & card compartments',
      'Custom brushed brass-tone hardware',
    ],
  },
  {
    id: 'kora-anodized-desk-speaker',
    name: 'Kora Anodized Desk Speaker',
    category: 'Electronics',
    price: 215,
    originalPrice: 250,
    discountLabel: 'NEW · 14% OFF',
    isNew: true,
    image: prodSpeakerImg,
    description:
      'Compact 360-degree wireless acoustic speaker wrapped in acoustic weave fabric and bead-blasted aluminum, featuring a full-grain leather carry loop and tactile volume dial.',
    colors: ['Warm Silver / Oat', 'Graphite / Charcoal'],
    highlights: [
      '360-degree omnidirectional acoustic dispersion',
      '18-hour battery life with USB-C PD charging',
      'IP54 splash resistance for studio or terrace use',
    ],
  },
]

export const ALL_PRODUCTS = [...TRENDING_PRODUCTS, ...NEW_ARRIVALS]
