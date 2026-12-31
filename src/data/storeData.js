/* ==========================================================================
   F3 Gold Covering — Storefront Catalog, Categories & Configuration
   Note: Rings and Necklace are excluded from top-level featured sections
   and quick cards; Necklace remains browsable inside Side Menu > Categories
   and existing Rings data/assets are retained in catalog storage.
   ========================================================================== */
window.F3StoreData = {
  // Point this to your deployed Python backend URL (e.g. 'https://f3-api.onrender.com')
  // Leave empty '' when serving static GitHub Pages without a backend, or set
  // 'http://127.0.0.1:8000' when running `python backend/server.py` locally.
  apiBaseUrl:
    typeof window !== 'undefined' && window.location && window.location.port === '8000'
      ? ''
      : 'http://127.0.0.1:8000',

  brand: {
    name: 'F3 Gold Covering',
    shortName: 'F3',
    tagline: 'Fine Gold Covering Jewelry',
    logo: './assets/f3-logo.png',
    announcement: 'All type of Gold Covering • Insured Shipping Across India',
    marqueeText: 'NEW YEAR offers on all covering jewelry in 30%.',
    discountPercent: 30,
    copyright: '© 2026–2027 F3 Gold Covering. All rights reserved.',
  },

  contact: {
    primaryPhone: '+91 75021 64425',
    primaryTel: 'tel:+917502164425',
    secondaryPhone: '+91 70105 05900',
    secondaryTel: 'tel:+917010505900',
    whatsappUrl: 'https://wa.me/917502164425',
    whatsappNumber: '917502164425',
    addressLine1: 'No. 90/6, 91/4, Thomas Street,',
    addressLine2: '(Roshan Bangles Back Side)',
    cityPin: 'Coimbatore - 641 007',
    hoursNote: 'Holidays may differ on Sunday alone from 10:00 AM – 2:00 PM.',
    instagramHandle: 'f3goldcovering',
    instagramUrl: 'https://www.instagram.com/f3goldcovering/',
    facebookName: 'Fthree Covering',
    facebookUrl: 'https://www.facebook.com/search/top?q=Fthree%20Covering',
  },

  metalTones: [
    { id: 'yellow', label: '22K Yellow Gold', hex: '#D4AF37', filterClass: 'tone-filter--yellow' },
    { id: 'antique', label: 'Antique Matte', hex: '#A67C2E', filterClass: 'tone-filter--antique' },
    { id: 'rose', label: 'Rose Gold Polish', hex: '#C98E79', filterClass: 'tone-filter--rose' },
  ],

  // Exact 6 categories shown inside Side Menu -> Categories accordion
  menuCategories: [
    { id: 'Earrings', slug: 'earrings', label: 'Earrings', countLabel: 'Jhumkas & Hoops', image: './assets/prod-antique-jhumka.jpg' },
    { id: 'Nose Ring', slug: 'nose-ring', label: 'Nose Ring', countLabel: 'Bridal Nath & Pins', image: './assets/prod-nose-nath.jpg' },
    { id: 'Necklace', slug: 'necklace', label: 'Necklace', countLabel: 'Chokers & Sets', image: './assets/prod-bridal-set.jpg' },
    { id: 'Bracelet', slug: 'bracelet', label: 'Bracelet', countLabel: 'Cuffs & Tennis', image: './assets/prod-rosette-bracelet.jpg' },
    { id: 'Bangles', slug: 'bangles', label: 'Bangles', countLabel: 'Kadas & Valaiyal', image: './assets/prod-temple-bangles.jpg' },
    { id: 'Tikkas', slug: 'tikkas', label: 'Tikkas', countLabel: 'Maang Tikkas', image: './assets/prod-tikka-lakshmi.jpg' },
  ],

  // Quick category cards shown on homepage (Necklace & Rings intentionally removed!)
  quickCategories: [
    {
      id: 'Earrings',
      slug: 'earrings',
      name: 'Earrings',
      countLabel: 'Jhumkas & Hoops',
      image: './assets/cat-earrings.jpg',
      alt: 'Sculptural luxury gold covering earrings',
    },
    {
      id: 'Nose Ring',
      slug: 'nose-ring',
      name: 'Nose Ring',
      countLabel: 'Bridal Nath & Pins',
      image: './assets/prod-nose-nath.jpg',
      alt: 'Traditional South Indian Kemp pearl bridal nose ring',
    },
    {
      id: 'Bracelet',
      slug: 'bracelet',
      name: 'Bracelet',
      countLabel: 'Cuffs & Tennis',
      image: './assets/prod-rosette-bracelet.jpg',
      alt: 'Gold covering floral rosette tennis bracelet',
    },
    {
      id: 'Bangles',
      slug: 'bangles',
      name: 'Bangles',
      countLabel: 'Kadas & Valaiyal',
      image: './assets/cat-bangles.jpg',
      alt: 'Stacked antique gold covering stone bangles',
    },
    {
      id: 'Tikkas',
      slug: 'tikkas',
      name: 'Tikkas',
      countLabel: 'Maang Tikkas',
      image: './assets/prod-tikka-lakshmi.jpg',
      alt: 'Antique Lakshmi peacock gold covering maang tikka',
    },
  ],

  // Complete product catalog (all 6 drawer categories have 2–3 real photographed products!)
  products: [
    // --- EARRINGS ---
    {
      id: 'f3-antique-jhumka',
      title: 'Antique Pearl-Drop Jhumka',
      category: 'Earrings',
      price: 699,
      mrp: 999,
      stock: 18,
      badge: 'Bestseller',
      isNewArrival: false,
      featuredTopLevel: true,
      rating: 4.9,
      reviews: 162,
      image: './assets/prod-antique-jhumka.jpg',
      alt: 'Antique gold covering bell jhumka earring adorned with champagne pearl cluster',
      defaultTone: 'antique',
      sizes: ['Standard (Pair)', 'Lightweight Screw-Back'],
      description:
        'Gracefully proportioned temple bell jhumkas finished in warm antique gold covering with hand-wired champagne pearl clusters that catch light with every turn.',
      specs: ['Featherlight Everyday Comfort', 'Champagne Pearl Ghungroo Drops', 'Secure Push / Screw Backing', '6 Month Color Warranty'],
    },
    {
      id: 'f3-coin-jhumka',
      title: 'Temple Coin-Drop Hoop Jhumka',
      category: 'Earrings',
      price: 839,
      mrp: 1199,
      stock: 14,
      badge: 'NEW',
      isNewArrival: true,
      featuredTopLevel: true,
      rating: 4.7,
      reviews: 73,
      image: './assets/prod-coin-jhumka.jpg',
      alt: 'Traditional Indian gold covering hoop jhumka earrings with shimmering coin drops',
      defaultTone: 'yellow',
      sizes: ['Standard (Pair)'],
      description:
        'A festive fusion of sculpted stone-studded hoops and traditional dome jhumkas finished with delicate swaying gold coin hangings — unmistakable Coimbatore temple flair.',
      specs: ['Dual Hoop + Dome Silhouette', 'Artisan Coin Drop Border', 'Nickel-Free Skin-Safe Finish', '6 Month Color Warranty'],
    },

    // --- NOSE RING ---
    {
      id: 'f3-kemp-nath',
      title: 'Bridal Kemp Pearl Nath',
      category: 'Nose Ring',
      price: 449,
      mrp: 649,
      stock: 12,
      badge: 'NEW',
      isNewArrival: true,
      featuredTopLevel: true,
      rating: 4.9,
      reviews: 58,
      image: './assets/prod-nose-nath.jpg',
      alt: 'Bridal gold covering nath nose ring with ruby Kemp stones and pearl side chain',
      defaultTone: 'yellow',
      sizes: ['Press-On (Non-Pierced)', 'Pierced Loop'],
      description:
        'An heirloom South Indian bridal nath featuring ruby Kemp stone petals, tiny uncut white stone accents, and a graceful multi-pearl side chain for effortless wedding styling.',
      specs: ['Non-Piercing & Pierced Options', 'Pearl-Strung Hair Hook Chain', 'Deep Ruby Kemp Stonework', '6 Month Color Warranty'],
    },
    {
      id: 'f3-floral-nose-pin',
      title: 'Lotus Floral Gold Nose Ring',
      category: 'Nose Ring',
      price: 299,
      mrp: 429,
      stock: 25,
      badge: 'Daily Wear',
      isNewArrival: false,
      featuredTopLevel: false,
      rating: 4.8,
      reviews: 41,
      image: './assets/prod-nose-pin.jpg',
      alt: 'Classic everyday gold covering floral embossed hoop nose ring with solitaire stone',
      defaultTone: 'yellow',
      sizes: ['8 mm Hoop', '10 mm Hoop'],
      description:
        'Minimal everyday elegance: a hinged 22K-look gold covering nose hoop carved with fine lotus-petal motifs and crowned with a petite clear solitaire sparkle.',
      specs: ['Easy Click-Hinge Closure', 'Lotus Engraved Gold Band', 'Hypoallergenic Smooth Tip', '6 Month Color Warranty'],
    },

    // --- BRACELET ---
    {
      id: 'f3-medallion-cuff',
      title: 'Imperial Medallion Chain Bracelet',
      category: 'Bracelet',
      price: 1119,
      mrp: 1599,
      stock: 9,
      badge: 'NEW',
      isNewArrival: true,
      featuredTopLevel: true,
      rating: 4.8,
      reviews: 61,
      image: './assets/prod-medallion-cuff.jpg',
      alt: 'Double-strand gold covering mesh chain bracelet with carved medallion centerpiece',
      defaultTone: 'yellow',
      sizes: ['6.5 in', '7.0 in', '7.5 in'],
      description:
        'Sleek dual-strand gold covering mesh bracelet anchored by an embossed royal medallion centerpiece — pairs effortlessly with silk sarees and tailored evening wear.',
      specs: ['Twin Woven Mesh Strands', 'High-Luster 22K Gold Look', 'Secure Lobster Clasp', '6 Month Color Warranty'],
    },
    {
      id: 'f3-rosette-bracelet',
      title: 'Heritage Rosette Tennis Bracelet',
      category: 'Bracelet',
      price: 979,
      mrp: 1399,
      stock: 3,
      badge: 'NEW',
      isNewArrival: true,
      featuredTopLevel: true,
      rating: 4.9,
      reviews: 47,
      image: './assets/prod-rosette-bracelet.jpg',
      alt: 'Floral gold covering rosette tennis bracelet with shimmering clear stones and toggle clasp',
      defaultTone: 'rose',
      sizes: ['6.5 in', '7.0 in', 'Adjustable Toggle'],
      description:
        'Delicate linked gold rosettes hand-set with radiant clear CZ stones and finished with a polished ring-and-bar toggle clasp for seamless bridal or party stacking.',
      specs: ['Articulated Floral Links', 'Sparkling AAA CZ Stones', 'Easy T-Bar Toggle Clasp', '6 Month Color Warranty'],
    },

    // --- BANGLES ---
    {
      id: 'f3-ruby-kada',
      title: 'Nakshi Ruby Filigree Kada Bangle',
      category: 'Bangles',
      price: 1329,
      mrp: 1899,
      stock: 8,
      badge: 'Signature',
      isNewArrival: false,
      featuredTopLevel: true,
      rating: 5.0,
      reviews: 114,
      image: './assets/prod-ruby-kada.jpg',
      alt: 'Ornate openable antique gold covering filigree kada bangle with ruby stones',
      defaultTone: 'antique',
      sizes: ['2.4', '2.6', '2.8'],
      description:
        'Meticulously pierced botanical nakshi work accented with vivid teardrop ruby stones. Hinged screw-clasp design slips effortlessly onto any wrist with solid-gold visual weight.',
      specs: ['Openable Screw-Clasp Hinge', 'Faceted Ruby-Tone Kemp Stones', 'Hand-Burnished Matte Polish', '6 Month Color Warranty'],
    },
    {
      id: 'f3-temple-valaiyal',
      title: 'Carved Temple Gold Bangles Pair',
      category: 'Bangles',
      price: 1539,
      mrp: 2199,
      stock: 6,
      badge: 'NEW',
      isNewArrival: true,
      featuredTopLevel: true,
      rating: 4.9,
      reviews: 82,
      image: './assets/prod-temple-bangles.jpg',
      alt: 'Pair of wide antique matte South Indian carved lotus gold covering bangles',
      defaultTone: 'antique',
      sizes: ['2.4', '2.6', '2.8'],
      description:
        'A matched pair of broad South Indian valaiyal bangles sculpted with deep lotus vines and fine rava bead edges in our signature matte antique micro-gold finish.',
      specs: ['Sold as Matched Pair (2 Bangles)', 'Traditional Rava Beaded Rim', 'Deep Floral Nakshi Engraving', '6 Month Color Warranty'],
    },

    // --- TIKKAS ---
    {
      id: 'f3-lakshmi-tikka',
      title: 'Antique Lakshmi Peacock Maang Tikka',
      category: 'Tikkas',
      price: 629,
      mrp: 899,
      stock: 5,
      badge: 'NEW',
      isNewArrival: true,
      featuredTopLevel: true,
      rating: 4.9,
      reviews: 66,
      image: './assets/prod-tikka-lakshmi.jpg',
      alt: 'Antique gold covering Lakshmi peacock maang tikka with ruby Kemp stones and pearl drops',
      defaultTone: 'antique',
      sizes: ['Standard Hook Chain'],
      description:
        'Traditional temple-carved Lakshmi centerpiece flanked by twin dancing peacocks, ruby Kemp accents, and pearl ghungroo droplets on a sculpted antique link chain.',
      specs: ['Authentic South Indian Temple Motif', 'Secure Top Hook Attachment', 'Lightweight Comfortable Drape', '6 Month Color Warranty'],
    },
    {
      id: 'f3-kundan-tikka',
      title: 'Royal Kundan Pearl Chand Tikka',
      category: 'Tikkas',
      price: 769,
      mrp: 1099,
      stock: 11,
      badge: 'Bridal',
      isNewArrival: false,
      featuredTopLevel: false,
      rating: 4.8,
      reviews: 54,
      image: './assets/prod-tikka-kundan.jpg',
      alt: 'Bridal chandbali-style gold covering kundan maang tikka with ivory pearl fringe',
      defaultTone: 'yellow',
      sizes: ['Standard Hook Chain'],
      description:
        'Crescent chandbali maang tikka set with uncut white kundan stones and edged with soft ivory seed pearls for luminous bridal receptions and sangeet evenings.',
      specs: ['Hand-Set Kundan Stone Work', 'Pearl-Strung Link Chain', 'Ivory Pearl Fringe Border', '6 Month Color Warranty'],
    },

    // --- NECKLACE (accessible inside Side Menu -> Categories -> Necklace; excluded from top-level homepage grid) ---
    {
      id: 'f3-bridal-choker-set',
      title: 'Royal Bridal Choker & Jhumka Set',
      category: 'Necklace',
      price: 2799,
      mrp: 3999,
      stock: 4,
      badge: 'Bridal',
      isNewArrival: false,
      featuredTopLevel: false,
      rating: 4.9,
      reviews: 128,
      image: './assets/prod-bridal-set.jpg',
      alt: 'Royal bridal gold covering choker necklace with matching earrings, ring, and bangles',
      defaultTone: 'yellow',
      sizes: ['Adjustable Dori', '16 in', '18 in'],
      description:
        'A regal South Indian bridal ensemble crafted with dense micro-gold covering, intricate filigree scrollwork, blush-pearl drops, and matching jhumka earrings, ring, and bangle pair.',
      specs: ['Micro-Gold Covering Finish', 'Includes Earrings & Maang Tikka', 'Hypoallergenic Base Alloy', '6 Month Color Warranty'],
    },
    {
      id: 'f3-kundan-choker',
      title: 'Maharani Pearl Kundan Choker',
      category: 'Necklace',
      price: 1959,
      mrp: 2799,
      stock: 7,
      badge: 'Classic',
      isNewArrival: false,
      featuredTopLevel: false,
      rating: 4.8,
      reviews: 94,
      image: './assets/prod-kundan-choker.jpg',
      alt: 'Traditional Indian woven gold mesh kundan choker with pearl and ruby pendant',
      defaultTone: 'antique',
      sizes: ['Adjustable Dori', '15 in', '17 in'],
      description:
        'Inspired by heirloom South Asian chokers, this woven matte-gold collar frames a luminous ruby-centered kundan pendant encircled with hand-strung pearl accents.',
      specs: ['Hand-Woven Flexible Mesh Collar', 'Kundan & Faux Ruby Centerpiece', 'Anti-Tarnish Seal Coat', '6 Month Color Warranty'],
    },
    {
      id: 'f3-filigree-necklace',
      title: 'Kanchana Mandala Filigree Necklace',
      category: 'Necklace',
      price: 899,
      mrp: 1299,
      stock: 15,
      badge: 'Minimal Luxe',
      isNewArrival: false,
      featuredTopLevel: false,
      rating: 4.8,
      reviews: 52,
      image: './assets/prod-filigree-chain.jpg',
      alt: 'Delicate filigree mandala gold covering necklace on warm ivory linen',
      defaultTone: 'rose',
      sizes: ['16 in', '18 in Adjustable'],
      description:
        'Inspired by sacred geometric temple mandalas, this fine filigree pendant necklace brings effortless modern minimalism to festive gifting and daily layering.',
      specs: ['Laser-Crisp Filigree Medallion', 'Available in 3 Gold Finishes', 'Gift-Ready Velvet Pouch', '6 Month Color Warranty'],
    },
  ],

  // Retained archived Rings data & assets so nothing is discarded from codebase
  archivedProducts: [
    {
      id: 'f3-braided-ring',
      title: 'Aurelia Braided Solitaire Ring',
      category: 'Rings',
      price: 489,
      mrp: 699,
      image: './assets/prod-braided-ring.jpg',
      note: 'Retained in archive per top-level catalog update.',
    },
  ],

  trustItems: [
    {
      id: 'looks',
      title: 'Premium Looks',
      description: 'Authentic 22K micro-gold luster that mirrors heirloom fine jewelry under every light.',
      icon: 'gem',
    },
    {
      id: 'quality',
      title: 'Trusted Quality',
      description: 'Skin-safe, nickel-free alloy crafted by skilled Coimbatore artisans with multi-layer sealing.',
      icon: 'shield',
    },
    {
      id: 'warranty',
      title: '6 Month Warranty',
      description: 'Dedicated color-care warranty and easy showroom support at Thomas Street, Coimbatore.',
      icon: 'award',
    },
  ],

  testimonials: [
    {
      id: 'rev-1',
      name: 'Priya Subramanian',
      city: 'Coimbatore',
      rating: 5,
      quote:
        'The Bridal Kemp Nath and Lakshmi Maang Tikka looked breathtaking for my sister’s muhurtham. Everyone thought it was pure heirloom gold!',
      tag: 'Verified Buyer',
    },
    {
      id: 'rev-2',
      name: 'Meenakshi Sundaram',
      city: 'Madurai',
      rating: 5,
      quote:
        'Ordered the Carved Temple Bangles and pearl jhumkas online. Safe cushioned packaging reached Madurai in 3 days, and the matte finish is unmatched.',
      tag: 'Verified Buyer',
    },
    {
      id: 'rev-3',
      name: 'Divya Krishnan',
      city: 'Chennai',
      rating: 5,
      quote:
        'F3 Gold Covering is my go-to store for festive jewelry. Their WhatsApp team helped with bangle sizing and the 6-month warranty gives real peace of mind.',
      tag: 'Repeat Customer',
    },
  ],

  faqs: [
    {
      id: 'faq-sizing-bangle',
      tag: 'Sizing',
      question: 'How do I choose the right bangle, bracelet, or tikka fit before ordering?',
      answer:
        'For bangles, measure the inner diameter of a well-fitting bangle you own: 57 mm is size 2.4, 60 mm is 2.6, and 63 mm is 2.8. Our bracelets feature adjustable links or toggle clasps, and maang tikkas come with universal top hooks. Message us on WhatsApp (+91 75021 64425) for instant sizing help.',
    },
    {
      id: 'faq-delivery',
      tag: 'Delivery',
      question: 'Do you offer insured shipping across India and how long does delivery take?',
      answer:
        'Yes! Every F3 Gold Covering order ships in tamper-proof cushioned packaging with transit insurance across India. Orders within Tamil Nadu typically arrive in 2–4 business days; pan-India metro deliveries take 4–7 business days with tracking shared via WhatsApp.',
    },
    {
      id: 'faq-warranty',
      tag: 'Warranty',
      question: 'What is covered under the F3 6-Month Warranty?',
      answer:
        'Our 6-month warranty covers unexpected polish fading or manufacturing clasp issues under normal festive and occasional wear. Bring the piece with your order reference to our Thomas Street, Coimbatore store or message +91 75021 64425.',
    },
    {
      id: 'faq-care',
      tag: 'Care',
      question: 'How should I care for my gold covering jewelry so the shine lasts?',
      answer:
        'Keep ornaments away from direct perfume sprays, hairspray, sweat, and harsh soaps. After wearing, gently wipe with a soft dry cotton cloth and store individually in its F3 velvet pouch to preserve the rich 22K luster.',
    },
    {
      id: 'faq-categories',
      tag: 'Catalog',
      question: 'Where can I browse Necklaces, Bridal Sets, Nose Rings, and Tikkas?',
      answer:
        'Open the Menu drawer at the top-left of the header and expand Categories to explore Earrings, Nose Ring, Necklace, Bracelet, Bangles, and Tikkas — or click New Arrivals for our latest additions.',
    },
  ],

  // Fallback preview data used ONLY if Admin Page is viewed on static GitHub Pages without Python backend
  demoOrders: [
    { id: 'F3-1046', customerName: 'Sangeetha Mohan', phone: '+91 95661 44903', city: 'Tiruppur', items: [{ title: 'Temple Coin-Drop Hoop Jhumka', category: 'Earrings', qty: 1, price: 839 }, { title: 'Royal Kundan Pearl Chand Tikka', category: 'Tikkas', qty: 1, price: 769 }], totalAmount: 1608, status: 'Pending', source: 'Website', createdAt: '2026-12-31T10:15:00+05:30' },
    { id: 'F3-1045', customerName: 'Anitha Ramesh', phone: '+91 90032 61288', city: 'Erode', items: [{ title: 'Imperial Medallion Chain Bracelet', category: 'Bracelet', qty: 1, price: 1119 }], totalAmount: 1119, status: 'Pending', source: 'WhatsApp', createdAt: '2026-12-31T08:40:00+05:30' },
    { id: 'F3-1044', customerName: 'Kavitha Natarajan', phone: '+91 98940 55102', city: 'Salem', items: [{ title: 'Carved Temple Gold Bangles Pair', category: 'Bangles', qty: 1, price: 1539 }, { title: 'Antique Lakshmi Peacock Maang Tikka', category: 'Tikkas', qty: 1, price: 629 }], totalAmount: 2168, status: 'Pending', source: 'Website', createdAt: '2026-12-30T16:20:00+05:30' },
    { id: 'F3-1043', customerName: 'Divya Krishnan', phone: '+91 97908 33219', city: 'Chennai', items: [{ title: 'Royal Bridal Choker & Jhumka Set', category: 'Necklace', qty: 1, price: 2799 }], totalAmount: 2799, status: 'Confirmed', source: 'Website', createdAt: '2026-12-29T13:10:00+05:30' },
    { id: 'F3-1042', customerName: 'Meenakshi Sundaram', phone: '+91 94431 20815', city: 'Madurai', items: [{ title: 'Antique Pearl-Drop Jhumka', category: 'Earrings', qty: 2, price: 699 }, { title: 'Bridal Kemp Pearl Nath', category: 'Nose Ring', qty: 1, price: 449 }], totalAmount: 1847, status: 'Shipped', source: 'WhatsApp', createdAt: '2026-12-27T11:30:00+05:30' },
    { id: 'F3-1041', customerName: 'Priya Subramanian', phone: '+91 98422 11042', city: 'Coimbatore', items: [{ title: 'Nakshi Ruby Filigree Kada Bangle', category: 'Bangles', qty: 1, price: 1329 }], totalAmount: 1329, status: 'Delivered', source: 'Website', createdAt: '2026-12-25T15:05:00+05:30' },
  ],

  formatINR(amount) {
    return '₹' + Number(amount || 0).toLocaleString('en-IN');
  },
};
