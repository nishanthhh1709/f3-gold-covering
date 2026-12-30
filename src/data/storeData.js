/* ==========================================================================
   F3 Gold Covering Jewelry — Storefront Catalog & Configuration
   ========================================================================== */
window.F3StoreData = {
  brand: {
    name: 'F3',
    tagline: 'Fine Gold Covering',
    logo: './assets/f3-logo.png',
    announcement: 'All type of Gold Covering • Insured Shipping Across India',
    marqueeText: 'NEW YEAR offers on all covering jewelry in 30%.',
    discountPercent: 30,
    copyright: '© 2026 F3 Gold Covering. All rights reserved.',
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
    hoursMain: '9:30 AM – 8:30 PM (Monday – Saturday)',
    hoursSunday: 'Sunday: 10:00 AM – 2:00 PM',
    hoursNote: "Holidays may differ on Sunday alone from 10:00 AM – 2:00 PM.",
    instagramHandle: 'f3goldcovering',
    instagramUrl: 'https://www.instagram.com/f3goldcovering/',
    facebookName: 'Fthree Covering',
    facebookUrl: 'https://www.facebook.com/search/top?q=Fthree%20Covering',
  },

  heroQuotes: [
    {
      quote:
        '“Gold covering is not merely an ornament — it is heritage reborn, giving every celebration the unmistakable radiance of 22K gold.”',
      author: 'F3 Atelier • Coimbatore',
    },
    {
      quote:
        '“Crafted for bridal vows, temple mornings, and effortless everyday grace — luxury that shines without compromise.”',
      author: 'Master Artisans of Thomas Street',
    },
    {
      quote:
        '“When fine micro-gold meets timeless South Indian artistry, every piece tells a story worthy of heirloom pride.”',
      author: 'The F3 Promise',
    },
  ],

  metalTones: [
    { id: 'yellow', label: '22K Yellow Gold', hex: '#D4AF37', filterClass: 'tone-filter--yellow' },
    { id: 'antique', label: 'Antique Matte', hex: '#A67C2E', filterClass: 'tone-filter--antique' },
    { id: 'rose', label: 'Rose Gold Polish', hex: '#C98E79', filterClass: 'tone-filter--rose' },
  ],

  categories: [
    {
      id: 'Rings',
      name: 'Rings',
      countLabel: 'Statement & Daily',
      image: './assets/cat-rings.jpg',
      alt: 'Handcrafted gold covering solitaire rings on warm textured surface',
    },
    {
      id: 'Earrings',
      name: 'Earrings',
      countLabel: 'Jhumkas & Studs',
      image: './assets/cat-earrings.jpg',
      alt: 'Sculptural luxury gold covering statement earrings',
    },
    {
      id: 'Necklaces',
      name: 'Necklaces',
      countLabel: 'Chokers & Harams',
      image: './assets/cat-necklaces.jpg',
      alt: 'Gold covering beaded drop necklace displayed on dark velvet',
    },
    {
      id: 'Bangles',
      name: 'Bangles',
      countLabel: 'Kadas & Bridal Sets',
      image: './assets/cat-bangles.jpg',
      alt: 'Stacked antique gold covering stone-studded bangles',
    },
  ],

  products: [
    {
      id: 'f3-bridal-choker-set',
      title: 'Royal Bridal Choker & Jhumka Set',
      category: 'Necklaces',
      price: 2799,
      mrp: 3999,
      badge: 'New Year Pick',
      rating: 4.9,
      reviews: 128,
      image: './assets/prod-bridal-set.jpg',
      alt: 'Royal bridal gold covering choker necklace with matching earrings, ring, and bangles',
      defaultTone: 'yellow',
      sizes: ['Adjustable Dori', '16 in', '18 in'],
      description:
        'A regal South Indian bridal ensemble crafted with dense micro-gold covering, intricate filigree scrollwork, soft blush-pearl drops, and matching jhumka earrings, ring, and bangle pair.',
      specs: ['Micro-Gold Covering Finish', 'Includes Earrings & Maang Tikka', 'Hypoallergenic Base Alloy', '6 Month Color Warranty'],
    },
    {
      id: 'f3-kundan-choker',
      title: 'Maharani Pearl Kundan Choker',
      category: 'Necklaces',
      price: 1959,
      mrp: 2799,
      badge: 'Bestseller',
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
      id: 'f3-antique-jhumka',
      title: 'Antique Pearl-Drop Jhumka',
      category: 'Earrings',
      price: 699,
      mrp: 999,
      badge: 'Classic',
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
      badge: 'Trending',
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
    {
      id: 'f3-ruby-kada',
      title: 'Nakshi Ruby Filigree Kada Bangle',
      category: 'Bangles',
      price: 1329,
      mrp: 1899,
      badge: 'Signature',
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
      id: 'f3-medallion-cuff',
      title: 'Imperial Medallion Chain Bracelet',
      category: 'Bangles',
      price: 1119,
      mrp: 1599,
      badge: 'Modern Luxe',
      rating: 4.8,
      reviews: 61,
      image: './assets/prod-medallion-cuff.jpg',
      alt: 'Double-strand gold covering mesh chain bracelet with carved medallion centerpiece',
      defaultTone: 'yellow',
      sizes: ['6.5 in', '7.0 in', '7.5 in'],
      description:
        'Sleek dual-strand gold covering mesh bracelet anchored by an embossed royal medallion centerpiece — pairs effortlessly with both silk sarees and tailored evening wear.',
      specs: ['Twin Woven Mesh Strands', 'High-Luster 22K Gold Look', 'Secure Lobster Clasp', '6 Month Color Warranty'],
    },
    {
      id: 'f3-braided-ring',
      title: 'Aurelia Braided Solitaire Ring',
      category: 'Rings',
      price: 489,
      mrp: 699,
      badge: 'Daily Wear',
      rating: 4.9,
      reviews: 88,
      image: './assets/prod-braided-ring.jpg',
      alt: 'Delicate braided gold covering solitaire ring on carved warm stone',
      defaultTone: 'yellow',
      sizes: ['US 6', 'US 7', 'US 8', 'Adjustable'],
      description:
        'A refined twisted-rope band crowned with a shimmering princess-cut cubic zirconia solitaire. Subtle luxury engineered to keep its warm golden glow through everyday wear.',
      specs: ['Princess-Cut AAA CZ Stone', 'Micro-Plated Braided Shank', 'Smooth Inner Comfort Fit', '6 Month Color Warranty'],
    },
    {
      id: 'f3-filigree-chain',
      title: 'Kanchana Mandala Pendant Ring Set',
      category: 'Rings',
      price: 629,
      mrp: 899,
      badge: 'New Arrival',
      rating: 4.8,
      reviews: 52,
      image: './assets/prod-filigree-chain.jpg',
      alt: 'Delicate filigree mandala gold covering medallion jewelry on warm ivory linen',
      defaultTone: 'rose',
      sizes: ['US 6', 'US 7', 'US 8', 'Free Size'],
      description:
        'Inspired by sacred geometric temple mandalas, this fine filigree piece brings effortless modern minimalism to festive gifting and daily stacking.',
      specs: ['Laser-Crisp Filigree Detailing', 'Available in 3 Gold Finishes', 'Gift-Ready Velvet Pouch', '6 Month Color Warranty'],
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
        'I wore the Royal Bridal Choker Set for my sister’s muhurtham and honestly no one could tell it was gold covering. The antique finish looks just like heirloom temple gold!',
      tag: 'Verified Buyer',
    },
    {
      id: 'rev-2',
      name: 'Meenakshi Sundaram',
      city: 'Madurai',
      rating: 5,
      quote:
        'Ordered the Nakshi Ruby Kada and pearl jhumkas online. Packaging was super safe, insured delivery reached Madurai in 3 days, and the shine is gorgeous even after repeated wear.',
      tag: 'Verified Buyer',
    },
    {
      id: 'rev-3',
      name: 'Divya Krishnan',
      city: 'Chennai',
      rating: 5,
      quote:
        'F3 is my go-to covering shop whenever I need festive pieces. Their customer care on WhatsApp helped me pick the exact bangle size and the 6-month warranty gives real peace of mind.',
      tag: 'Repeat Customer',
    },
  ],

  faqs: [
    {
      id: 'faq-sizing-bangle',
      tag: 'Sizing',
      question: 'How do I choose the right bangle or ring size before ordering?',
      answer:
        'For bangles, measure the inner diameter of a well-fitting bangle you already own: 57 mm corresponds to size 2.4, 60 mm to 2.6, and 63 mm to 2.8. Most of our necklaces include an adjustable dori/hook extender, and several rings come in adjustable or standard Indian sizes. Unsure? Tap our floating Call Customer Care button or WhatsApp us on +91 75021 64425 for instant sizing guidance.',
    },
    {
      id: 'faq-delivery',
      tag: 'Delivery',
      question: 'Do you offer insured shipping across India and how long does delivery take?',
      answer:
        'Yes! Every F3 order ships with tamper-proof cushioned packaging and transit insurance across India. Orders within Tamil Nadu (including Coimbatore, Chennai, and Madurai) typically arrive in 2–4 business days; pan-India metro deliveries take 4–7 business days with live tracking shared on WhatsApp.',
    },
    {
      id: 'faq-warranty',
      tag: 'Warranty',
      question: 'What is covered under the F3 6-Month Warranty?',
      answer:
        'Our 6-month warranty covers unexpected polish fading or manufacturing clasp issues under normal festive and occasional wear. Simply bring the piece with your order reference to our Thomas Street, Coimbatore store or message our care team on WhatsApp (+91 75021 64425) for swift assistance.',
    },
    {
      id: 'faq-care',
      tag: 'Care',
      question: 'How should I care for my gold covering jewelry so the shine lasts?',
      answer:
        'Keep your pieces away from direct perfume sprays, hairspray, sweat, and harsh soaps. After wearing, gently wipe with a soft dry cotton cloth and store each ornament individually in its F3 zip-lock or velvet pouch. Following this simple ritual preserves the rich 22K luster for years.',
    },
    {
      id: 'faq-offer',
      tag: 'Offer',
      question: 'Is the New Year 30% offer applied to all gold covering designs?',
      answer:
        'Yes — every featured item online currently reflects the New Year 30% savings against MRP. For bulk bridal trousseau packages or custom orders, call us directly on +91 75021 64425 or +91 70105 05900.',
    },
  ],

  formatINR(amount) {
    return '₹' + Number(amount).toLocaleString('en-IN');
  },
};
