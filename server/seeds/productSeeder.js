import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

import Product from '../models/Product.js';

const products = [
  {
    _id: "60c72b2f9b1d8b2bad000001",
    name: 'Obsidian Trench Coat',
    slug: 'obsidian-trench-coat',
    description: 'A structured, floor-length trench coat in deep obsidian. Crafted from water-resistant wool blend with satin lining.',
    price: 420,
    compareAtPrice: 580,
    category: 'Outerwear',
    images: [
      { url: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=800', alt: 'Obsidian Trench Coat' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Black', 'Charcoal'],
    stock: 25,
    sku: 'OTC-001',
    tags: ['featured', 'outerwear', 'trench'],
    isFeatured: true,
    isActive: true
  },
  {
    _id: "60c72b2f9b1d8b2bad000002",
    name: 'Void Oversized Blazer',
    slug: 'void-oversized-blazer',
    description: 'Deconstructed oversized blazer with raw hem edges. A wardrobe anchor for the modern minimalist.',
    price: 310,
    compareAtPrice: 400,
    category: 'Outerwear',
    images: [
      { url: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800', alt: 'Void Oversized Blazer' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Cream', 'Black', 'Grey'],
    stock: 18,
    sku: 'VOB-002',
    tags: ['featured', 'blazer'],
    isFeatured: true,
    isActive: true
  },
  {
    _id: "60c72b2f9b1d8b2bad000003",
    name: 'Eclipse Leather Jacket',
    slug: 'eclipse-leather-jacket',
    description: 'Full-grain vegetable-tanned leather jacket. Gets better with every wear.',
    price: 680,
    compareAtPrice: 850,
    category: 'Outerwear',
    images: [
      { url: 'https://images.unsplash.com/photo-1520975954732-35dd22299614?w=800', alt: 'Eclipse Leather Jacket' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Black', 'Tan', 'Burgundy'],
    stock: 12,
    sku: 'ELJ-003',
    tags: ['featured', 'leather', 'jacket'],
    isFeatured: true,
    isActive: true
  },
  {
    _id: "60c72b2f9b1d8b2bad000004",
    name: 'Phantom Cargo Pants',
    slug: 'phantom-cargo-pants',
    description: 'Utility-forward cargo pants in heavyweight cotton. Six pockets, tapered fit, adjustable ankle straps.',
    price: 195,
    compareAtPrice: 240,
    category: 'Essentials',
    images: [
      { url: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=800', alt: 'Phantom Cargo Pants' }
    ],
    sizes: ['28', '30', '32', '34', '36'],
    colors: ['Black', 'Olive', 'Stone'],
    stock: 40,
    sku: 'PCP-004',
    tags: ['cargo', 'pants', 'essentials'],
    isFeatured: false,
    isActive: true
  },
  {
    _id: "60c72b2f9b1d8b2bad000005",
    name: 'Abyss Knit Turtleneck',
    slug: 'abyss-knit-turtleneck',
    description: 'Ribbed merino wool turtleneck. Slim fit, extra-long body length for tucking or layering.',
    price: 145,
    compareAtPrice: null,
    category: 'Essentials',
    images: [
      { url: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800', alt: 'Abyss Knit Turtleneck' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Black', 'Ivory', 'Forest Green', 'Rust'],
    stock: 55,
    sku: 'AKT-005',
    tags: ['knitwear', 'essentials', 'turtleneck'],
    isFeatured: false,
    isActive: true
  },
  {
    _id: "60c72b2f9b1d8b2bad000006",
    name: 'Gravity Platform Boots',
    slug: 'gravity-platform-boots',
    description: '5cm platform chelsea boots in polished leather. Pull-on elastic panels, rubber lug sole.',
    price: 380,
    compareAtPrice: 460,
    category: 'Footwear',
    images: [
      { url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800', alt: 'Gravity Platform Boots' }
    ],
    sizes: ['36', '37', '38', '39', '40', '41', '42', '43'],
    colors: ['Black', 'White'],
    stock: 20,
    sku: 'GPB-006',
    tags: ['featured', 'boots', 'footwear'],
    isFeatured: true,
    isActive: true
  },
  {
    _id: "60c72b2f9b1d8b2bad000007",
    name: 'Zero Sneaker Low',
    slug: 'zero-sneaker-low',
    description: 'Minimalist low-top sneaker. Leather upper, contrast sole, tonal lacing.',
    price: 220,
    compareAtPrice: null,
    category: 'Footwear',
    images: [
      { url: 'https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=800', alt: 'Zero Sneaker Low' }
    ],
    sizes: ['38', '39', '40', '41', '42', '43', '44', '45'],
    colors: ['Triple White', 'Triple Black', 'Bone'],
    stock: 60,
    sku: 'ZSL-007',
    tags: ['sneakers', 'footwear', 'minimal'],
    isFeatured: false,
    isActive: true
  },
  {
    _id: "60c72b2f9b1d8b2bad000008",
    name: 'Dark Matter Mule',
    slug: 'dark-matter-mule',
    description: 'Sculptural backless mule with architectural block heel. Suede upper.',
    price: 265,
    compareAtPrice: 320,
    category: 'Footwear',
    images: [
      { url: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800', alt: 'Dark Matter Mule' }
    ],
    sizes: ['36', '37', '38', '39', '40', '41'],
    colors: ['Black', 'Camel', 'Bordeaux'],
    stock: 15,
    sku: 'DMM-008',
    tags: ['mules', 'footwear', 'heels'],
    isFeatured: false,
    isActive: true
  },
  {
    _id: "60c72b2f9b1d8b2bad000009",
    name: 'Signal Cross-Body Bag',
    slug: 'signal-cross-body-bag',
    description: 'Structured mini cross-body in pebbled leather. Gold-tone hardware, three compartments.',
    price: 295,
    compareAtPrice: 360,
    category: 'Accessories',
    images: [
      { url: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800', alt: 'Signal Cross-Body Bag' }
    ],
    sizes: ['One Size'],
    colors: ['Black', 'Cognac', 'Slate'],
    stock: 22,
    sku: 'SCB-009',
    tags: ['featured', 'bags', 'accessories'],
    isFeatured: true,
    isActive: true
  },
  {
    _id: "60c72b2f9b1d8b2bad000010",
    name: 'Orbit Wide-Brim Hat',
    slug: 'orbit-wide-brim-hat',
    description: 'Structured wide-brim hat in 100% wool felt. Grosgrain ribbon trim.',
    price: 115,
    compareAtPrice: null,
    category: 'Accessories',
    images: [
      { url: 'https://images.unsplash.com/photo-1521369909029-2afed882baee?w=800', alt: 'Orbit Wide-Brim Hat' }
    ],
    sizes: ['S/M', 'L/XL'],
    colors: ['Black', 'Camel', 'Ivory'],
    stock: 30,
    sku: 'OWH-010',
    tags: ['hats', 'accessories'],
    isFeatured: false,
    isActive: true
  },
  {
    _id: "60c72b2f9b1d8b2bad000011",
    name: 'Void Leather Belt',
    slug: 'void-leather-belt',
    description: 'Full-grain leather belt with minimal rectangular buckle. 3cm width.',
    price: 85,
    compareAtPrice: null,
    category: 'Accessories',
    images: [
      { url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800', alt: 'Void Leather Belt' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black', 'Tan'],
    stock: 80,
    sku: 'VLB-011',
    tags: ['belt', 'accessories', 'essentials'],
    isFeatured: false,
    isActive: true
  },
  {
    _id: "60c72b2f9b1d8b2bad000012",
    name: 'Monolith Sunglasses',
    slug: 'monolith-sunglasses',
    description: 'Oversized rectangular acetate frames. UV400 lenses, spring hinges.',
    price: 180,
    compareAtPrice: 220,
    category: 'Accessories',
    images: [
      { url: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800', alt: 'Monolith Sunglasses' }
    ],
    sizes: ['One Size'],
    colors: ['Black', 'Tortoise', 'Clear'],
    stock: 35,
    sku: 'MSG-012',
    tags: ['sunglasses', 'accessories'],
    isFeatured: false,
    isActive: true
  },
  {
    _id: "60c72b2f9b1d8b2bad000013",
    name: 'Fragment Maxi Skirt',
    slug: 'fragment-maxi-skirt',
    description: 'Floor-length bias-cut skirt in silk charmeuse. Side slit, invisible zip.',
    price: 230,
    compareAtPrice: 290,
    category: 'Essentials',
    images: [
      { url: 'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=800', alt: 'Fragment Maxi Skirt' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Black', 'Ivory', 'Midnight Blue'],
    stock: 20,
    sku: 'FMS-013',
    tags: ['skirt', 'essentials', 'silk'],
    isFeatured: false,
    isActive: true
  },
  {
    _id: "60c72b2f9b1d8b2bad000014",
    name: 'Null Hoodie',
    slug: 'null-hoodie',
    description: '500gsm heavyweight cotton hoodie. Dropped shoulders, kangaroo pocket, brushed interior.',
    price: 165,
    compareAtPrice: null,
    category: 'Essentials',
    images: [
      { url: 'https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=800', alt: 'Null Hoodie' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Black', 'Ash Grey', 'Washed Black'],
    stock: 75,
    sku: 'NHD-014',
    tags: ['hoodie', 'essentials', 'streetwear'],
    isFeatured: false,
    isActive: true
  },
  {
    _id: "60c72b2f9b1d8b2bad000015",
    name: 'Spectrum Puffer Vest',
    slug: 'spectrum-puffer-vest',
    description: 'Quilted down-fill vest with high collar. Matte nylon shell, two-way zip.',
    price: 275,
    compareAtPrice: 330,
    category: 'Outerwear',
    images: [
      { url: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800', alt: 'Spectrum Puffer Vest' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Black', 'Olive', 'Navy'],
    stock: 28,
    sku: 'SPV-015',
    tags: ['outerwear', 'puffer', 'vest'],
    isFeatured: false,
    isActive: true
  },
  {
    _id: "60c72b2f9b1d8b2bad000016",
    name: 'Static Wool Scarf',
    slug: 'static-wool-scarf',
    description: 'Extra-long 100% merino scarf, 200cm × 40cm. Fringed ends.',
    price: 95,
    compareAtPrice: null,
    category: 'Accessories',
    images: [
      { url: 'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=800', alt: 'Static Wool Scarf' }
    ],
    sizes: ['One Size'],
    colors: ['Ecru', 'Black', 'Burgundy', 'Grey'],
    stock: 50,
    sku: 'SWS-016',
    tags: ['scarf', 'accessories', 'winter'],
    isFeatured: false,
    isActive: true
  },
  {
    _id: "60c72b2f9b1d8b2bad000017",
    name: 'Warp Ribbed Tank',
    slug: 'warp-ribbed-tank',
    description: 'Stretch-rib tank top, elongated body, scoop neck. A layering essential.',
    price: 55,
    compareAtPrice: null,
    category: 'Essentials',
    images: [
      { url: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=800', alt: 'Warp Ribbed Tank' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Black', 'White', 'Grey', 'Beige'],
    stock: 100,
    sku: 'WRT-017',
    tags: ['tank', 'essentials', 'basics'],
    isFeatured: false,
    isActive: true
  },
  {
    _id: "60c72b2f9b1d8b2bad000018",
    name: 'Collapse Denim Jacket',
    slug: 'collapse-denim-jacket',
    description: 'Vintage-wash denim jacket with subtle distressing. Relaxed fit, double chest pockets.',
    price: 210,
    compareAtPrice: 260,
    category: 'Outerwear',
    images: [
      { url: 'https://images.unsplash.com/photo-1523205771623-e0faa4d2813d?w=800', alt: 'Collapse Denim Jacket' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Washed Blue', 'Acid Black', 'Raw Indigo'],
    stock: 32,
    sku: 'CDJ-018',
    tags: ['denim', 'outerwear', 'jacket'],
    isFeatured: false,
    isActive: true
  },
  {
    _id: "60c72b2f9b1d8b2bad000019",
    name: 'Flux Tote Bag',
    slug: 'flux-tote-bag',
    description: 'Structured leather tote, interior zip pocket, magnetic snap closure. Fits 15" laptop.',
    price: 340,
    compareAtPrice: 420,
    category: 'Accessories',
    images: [
      { url: 'https://images.unsplash.com/photo-1591561954557-26941169b49e?w=800', alt: 'Flux Tote Bag' }
    ],
    sizes: ['One Size'],
    colors: ['Black', 'Tan', 'Forest'],
    stock: 18,
    sku: 'FTB-019',
    tags: ['tote', 'bags', 'accessories'],
    isFeatured: false,
    isActive: true
  },
  {
    _id: "60c72b2f9b1d8b2bad000020",
    name: 'Shade Chelsea Boot',
    slug: 'shade-chelsea-boot',
    description: 'Classic chelsea silhouette reimagined. Almond toe, stacked leather heel, elastic gussets.',
    price: 295,
    compareAtPrice: 350,
    category: 'Footwear',
    images: [
      { url: 'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=800', alt: 'Shade Chelsea Boot' }
    ],
    sizes: ['36', '37', '38', '39', '40', '41', '42', '43', '44'],
    colors: ['Black', 'Dark Brown', 'Cognac'],
    stock: 24,
    sku: 'SCB-020',
    tags: ['featured', 'boots', 'chelsea', 'footwear'],
    isFeatured: true,
    isActive: true
  }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected for seeding...');
    await Product.deleteMany({});
    console.log('Existing products cleared.');
    const inserted = await Product.insertMany(products);
    console.log(`✅ ${inserted.length} products seeded successfully.`);
    process.exit(0);
  } catch (err) {
    console.error('Seeding failed:', err);
    process.exit(1);
  }
};

seedDB();
