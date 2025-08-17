export interface Product {
  id: string;
  name: string;
  price: number;
  images: string[];
  alt: string;
  category: string;
  volume?: string;
  botanicalPercentage?: string;
  suitableFor: string;
  description: string;
  aboutItems: string[];
  keyIngredients?: string[];
  howToUse?: string[];
  benefits?: string[];
}

export const productsData: Product[] = [
  {
    id: 'gloha-conditioner',
    name: 'GLOHA Conditioner',
    price: 999,
    images: [
      "/lovable-uploads/conditioner1.jpg",
      "/lovable-uploads/conditioner2.jpg",
      "/lovable-uploads/all.jpg",
      "/lovable-uploads/all2.jpg"
    ],
    alt: "Swan Botanicals GLOHA Conditioner",
    category: 'Conditioner',
    volume: "200 ML",
    botanicalPercentage: "99%",
    suitableFor: "All Hair Types",
    description: "Transform your hair with our deeply nourishing conditioner that combines the power of natural botanicals with advanced hair care science.",
    aboutItems: [
      "Deeply Nourishing: Infused with coconut milk oil and jojoba oil to provide intense hydration and repair damaged hair strands.",
      "Natural Ingredients: Contains argan oil, aloe vera, and apple cider extracts for silky, manageable hair.",
      "Detangling Power: Makes combing effortless while reducing hair breakage and split ends.",
      "pH Balanced: Maintains your hair's natural pH level for optimal health and shine.",
      "Sulfate & Silicone Free: Gentle formula that won't strip natural oils or build up on your hair.",
      "Lightweight Formula: Provides deep conditioning without weighing your hair down."
    ],
    keyIngredients: [
      "Coconut Milk Oil - Deep conditioning and detangling",
      "Jojoba Oil - Lightweight moisture without greasiness", 
      "Argan Oil - Intense moisture and frizz control",
      "Aloe Vera Extract - Soothing and healing properties",
      "Apple Cider Oil - pH balancing and shine enhancement"
    ],
    howToUse: [
      "After shampooing, gently squeeze excess water from hair",
      "Apply conditioner from mid-length to ends, avoiding roots",
      "Leave on for 2-3 minutes for deep conditioning",
      "Rinse thoroughly with lukewarm water",
      "Use 2-3 times per week or as needed"
    ],
    benefits: ['Deep nourishment', 'Detangles hair', 'Adds natural shine', 'Sulfate-free formula']
  },
  {
    id: 'gloha-shampoo-60ml',
    name: 'GLOHA Shampoo - 60ml',
    price: 199,
    images: [
      "/lovable-uploads/shampoo2_60ml.jpg",
      "/lovable-uploads/all.jpg",
      "/lovable-uploads/all2.jpg"
    ],
    alt: "Swan Botanicals GLOHA Shampoo - 60ml",
    category: 'Shampoo',
    volume: "60 ML",
    botanicalPercentage: "98%",
    suitableFor: "All Hair Types",
    description: "Perfect travel-sized gentle cleansing shampoo that purifies your hair while maintaining its natural moisture balance.",
    aboutItems: [
      "Gentle Cleansing: Removes dirt, oil, and buildup without harsh sulfates that can damage your hair.",
      "Travel-Friendly Size: Convenient 60ml bottle perfect for trips, gym bags, or trying our formula.",
      "Natural Ingredients: Contains wheat protein, aloe vera, green tea extract, and coconut oil for healthy hair.",
      "pH Balanced: Maintains optimal scalp health while cleansing thoroughly.",
      "Color-Safe: Gentle enough for color-treated and chemically processed hair.",
      "Daily Use: Mild formula suitable for frequent washing without over-stripping."
    ],
    keyIngredients: [
      "Wheat Protein - Strengthens and repairs damaged hair",
      "Aloe Vera Extract - Soothes scalp and provides moisture",
      "Green Tea Extract - Antioxidant protection and growth support",
      "Coconut Oil - Nourishment and natural cleansing",
      "Natural Surfactants - Gentle, sulfate-free cleansing"
    ],
    howToUse: [
      "Wet hair thoroughly with warm water",
      "Apply a small amount to palm and work into a lather",
      "Massage gently into scalp and hair from roots to ends",
      "Rinse thoroughly until water runs clear",
      "Follow with GLOHA Conditioner for best results"
    ],
    benefits: ['Gentle cleansing', 'Travel-friendly size', 'pH balanced', 'No harsh chemicals']
  },
  {
    id: 'gloha-shampoo-300ml',
    name: 'GLOHA Shampoo - 300ml',
    price: 1049,
    images: [
      "/lovable-uploads/shampoo1_300ml.jpg",
      "/lovable-uploads/shampoo1_300ml1.jpg",
      "/lovable-uploads/all.jpg",
      "/lovable-uploads/all2.jpg"
    ],
    alt: "Swan Botanicals GLOHA Shampoo - 300ml",
    category: 'Shampoo',
    volume: "300 ML",
    botanicalPercentage: "98%",
    suitableFor: "All Hair Types",
    description: "Our premium value-size shampoo delivers professional salon results with every wash using nature's finest botanical ingredients.",
    aboutItems: [
      "Gentle Cleansing: Advanced formula cleanses deeply while preserving your hair's natural protective oils.",
      "Value Size: Generous 300ml bottle provides long-lasting hair care value for the whole family.",
      "Natural Ingredients: Enriched with wheat protein, aloe vera, green tea, and coconut oil for optimal hair health.",
      "pH Balanced: Scientifically formulated to maintain your scalp's natural pH balance.",
      "Sulfate-Free: No harsh detergents that can cause dryness, irritation, or color fading.",
      "Professional Results: Salon-quality cleansing that leaves hair soft, manageable, and naturally shiny."
    ],
    keyIngredients: [
      "Wheat Protein - Rebuilds hair structure and adds volume",
      "Aloe Vera Extract - Healing and moisturizing properties",
      "Green Tea Extract - Stimulates circulation and prevents damage",
      "Coconut Oil - Deep nourishment and natural shine",
      "Argan Oil - Smoothing and frizz control"
    ],
    howToUse: [
      "Thoroughly wet hair with lukewarm water",
      "Apply a quarter-sized amount to your palm",
      "Create a rich lather and massage into scalp for 1-2 minutes",
      "Work lather through hair from roots to ends",
      "Rinse completely and follow with conditioner if needed"
    ],
    benefits: ['Gentle cleansing', 'Value size', 'pH balanced', 'Sulfate-free']
  },
  {
    id: 'gloha-hair-oil',
    name: 'GLOHA Hair Oil',
    price: 929,
    images: [
      "/lovable-uploads/hair_oil1.jpg",
      "/lovable-uploads/hair_oil2.jpg",
      "/lovable-uploads/all.jpg",
      "/lovable-uploads/all2.jpg"
    ],
    alt: "Swan Botanicals GLOHA Hair Oil",
    category: 'Hair Oil',
    volume: "100 ML",
    botanicalPercentage: "99%",
    suitableFor: "All Hair Types",
    description: "Our signature hair oil blend featuring 18+ powerful herbs and botanicals for complete hair and scalp nourishment.",
    aboutItems: [
      "Deeply Nourishing: Made with 18+ premium herbs and natural oils to keep your hair healthy and strong from root to tip.",
      "Natural Ingredients: Contains bhringraj, amla, hibiscus, fenugreek, coconut oil, and rosemary for soft, shiny hair.",
      "Multi-Use: Can be used as a pre-shampoo treatment, leave-in serum, or overnight hair mask for maximum flexibility.",
      "Controls Frizz: Helps manage frizz and flyaways, leaving your hair smooth and easy to style throughout the day.",
      "Safe for All Hair: Works wonderfully on dry, damaged, curly, straight, and color-treated hair without weighing it down.",
      "Non-Sticky & Lightweight: Absorbs easily into hair and scalp without feeling greasy or leaving residue."
    ],
    keyIngredients: [
      "Bhringraj Extract - Known as the 'king of herbs' for hair growth",
      "Amla Oil - Vitamin C rich, prevents premature graying",
      "Hibiscus Flowers & Leaves - Natural conditioning and shine",
      "Fenugreek Oil - Strengthens follicles and promotes growth",
      "Coconut Oil - Deep penetrating moisture and protection",
      "Rosemary Extract - Stimulates circulation and growth"
    ],
    howToUse: [
      "Section hair and apply oil to scalp and lengths",
      "Massage gently for 5-10 minutes to stimulate circulation",
      "For pre-shampoo treatment: Leave on 30 minutes, then shampoo",
      "For leave-in: Apply small amount to damp hair ends",
      "For overnight mask: Apply generously and wash in morning"
    ],
    benefits: ['18+ herb blend', 'Scalp nourishment', 'Hair growth support', 'Natural protection']
  },
  {
    id: 'gloha-set-3',
    name: 'GLOHA Shampoo & Conditioner Set',
    price: 2049,
    images: [
      "/lovable-uploads/set3.jpg",
      "/lovable-uploads/all.jpg",
      "/lovable-uploads/all2.jpg"
    ],
    alt: "Swan Botanicals GLOHA Shampoo & Conditioner Set",
    category: 'Sets',
    volume: "300 ML + 200 ML",
    botanicalPercentage: "98%",
    suitableFor: "All Hair Types",
    description: "The perfect duo for complete hair care - our gentle shampoo and nourishing conditioner work together for optimal results.",
    aboutItems: [
      "Complete Hair Care: Perfectly matched shampoo and conditioner duo designed to work synergistically for best results.",
      "Perfect Duo: Gentle cleansing shampoo followed by deeply nourishing conditioner for salon-quality hair care at home.",
      "Better Value: Save money with this bundled set compared to purchasing items separately.",
      "Coordinated Routine: Formulated to complement each other, ensuring optimal pH balance and moisture levels.",
      "Family Size: Generous quantities perfect for regular use by the whole family for 2-3 months.",
      "Professional Results: Achieve smooth, shiny, manageable hair with this expertly paired combination."
    ],
    keyIngredients: [
      "Wheat Protein - Strengthens and repairs in both products",
      "Aloe Vera Extract - Consistent soothing benefits",
      "Coconut Oils - Nourishment throughout your routine",
      "Natural Botanicals - Harmonized plant extracts",
      "pH Balancing Agents - Optimal scalp health maintenance"
    ],
    howToUse: [
      "Start with GLOHA Shampoo on wet hair",
      "Massage into scalp and rinse thoroughly",
      "Apply GLOHA Conditioner from mid-length to ends",
      "Leave conditioner for 2-3 minutes for deep treatment",
      "Rinse completely and style as desired"
    ],
    benefits: ['Complete hair care', 'Perfect duo', 'Better value', 'Coordinated routine']
  },
  {
    id: 'gloha-set-1',
    name: 'GLOHA Complete Set (Conditioner, Shampoo and Hair Oil)',
    price: 2999,
    images: [
      "/lovable-uploads/set1.jpg",
      "/lovable-uploads/set2.jpg",
      "/lovable-uploads/all.jpg",
      "/lovable-uploads/all2.jpg"
    ],
    alt: "Swan Botanicals GLOHA Complete Set (Conditioner, Shampoo and Hair Oil)",
    category: 'Sets',
    volume: "300 ML + 200 ML + 100 ML",
    botanicalPercentage: "99%",
    suitableFor: "All Hair Types",
    description: "The ultimate hair care experience - our complete three-step system for transformation from damaged to healthy, gorgeous hair.",
    aboutItems: [
      "Complete Hair Care System: Everything you need for a professional hair care routine - shampoo, conditioner, and nourishing hair oil.",
      "Best Value: Maximum savings when you purchase our complete range together in this comprehensive bundle.",
      "All-in-One Solution: From cleansing to conditioning to treatment, this set addresses every aspect of hair health.",
      "Comprehensive Routine: Three perfectly formulated products that work in harmony for maximum hair transformation.",
      "Professional Grade: Salon-quality results with our most advanced botanical formulations in one convenient package.",
      "Long-Lasting: Complete set provides 3-4 months of regular use, making it the most economical choice for hair care."
    ],
    keyIngredients: [
      "18+ Botanical Herbs - Complete range of hair-nourishing plants",
      "Wheat Protein Complex - Comprehensive hair strengthening",
      "Natural Oil Blend - Deep nourishment and protection", 
      "Aloe Vera & Coconut - Soothing and moisturizing base",
      "Antioxidant Extracts - Environmental protection and repair"
    ],
    howToUse: [
      "Pre-treat with GLOHA Hair Oil 30 minutes before washing",
      "Cleanse with GLOHA Shampoo, massaging gently",
      "Apply GLOHA Conditioner for deep nourishment",
      "Use hair oil as leave-in treatment on damp hair",
      "Style as usual and enjoy your transformed hair"
    ],
    benefits: ['Complete hair care system', 'Best value', 'All-in-one solution', 'Comprehensive routine']
  }
];

export const getProductById = (id: string): Product | undefined => {
  return productsData.find(product => product.id === id);
};

export const getProductsByCategory = (category: string): Product[] => {
  return productsData.filter(product => product.category === category);
};

// For backward compatibility with existing code
export const products = productsData.map(product => ({
  id: product.id,
  name: product.name,
  price: product.price,
  images: product.images,
  alt: product.alt,
  category: product.category,
  benefits: product.benefits
}));
