window.ELANDIN_CONFIG = {
  setup: {
    checkoutConnected: false,
    newsletterConnected: false
  },
  brand: {
    name: "Elandin",
    shortName: "elandin",
    descriptor: "OBJECTS FOR LIVING",
    logo: "",
    currency: "INR",
    locale: "en-IN",
    metaDescription: "Elandin brings considered objects and small rituals to the everyday home.",
    announcement: "A little more beauty for everyday living",
    heroEyebrow: "Objects for home & table",
    heroTitle: "A little more<br><em>beautiful</em> every day.",
    heroCopy: "Considered objects for the rooms, rituals, and moments that make a home your own.",
    heroCaptionLeft: "ELANDIN · HOME & TABLE",
    heroCaptionRight: "Objects for a life well lived",
    heroImage: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2200&q=88",
    heroImageAlt: "A warm and quietly layered living room",
    introEyebrow: "A point of view",
    introTitle: "Home is found in<br><em>the details.</em>",
    introCopy: "The first cup in the morning. A table made ready for friends. The familiar pieces that make an ordinary day feel like your own. Elandin is a considered collection for living beautifully, every day.",
    categoryEyebrow: "Find your feeling",
    categoryTitle: "A place for every ritual.",
    collectionEyebrow: "The collection",
    collectionTitle: "Pieces to keep close.",
    previewNotice: "Preview collection · Product names, photos, prices, and options are examples",
    storyEyebrow: "The Elandin approach",
    storyTitle: "Choose well.<br><em>Live with feeling.</em>",
    storyCopy: "We look for pieces with a sense of ease: useful in the hand, lovely in the room, and made to find their own place in your day. A thoughtful home grows one good thing at a time.",
    storyImage: "https://images.unsplash.com/photo-1603199506016-b9a594b593c0?auto=format&fit=crop&w=1500&q=88",
    storyImageAlt: "Sunlight falling across a home interior",
    valuesEyebrow: "The Elandin edit",
    valuesTitle: "Made for the moments<br><em>that matter.</em>",
    values: [
      { number: "01", title: "A slower morning", copy: "A familiar cup, a little light, and nowhere else to be just yet." },
      { number: "02", title: "A table made ready", copy: "Simple pieces that make room for good food and unhurried company." },
      { number: "03", title: "A space of your own", copy: "The details that bring a room closer to the feeling of home." }
    ],
    newsletterEyebrow: "A letter from Elandin",
    newsletterHeading: "Room for<br>inspiration.",
    newsletterCopy: "Thoughtful notes for a more considered home: new finds, small rituals, and ideas to return to.",
    footerTagline: "A considered collection for living beautifully, every day.",
    contactText: "Contact details will be added before launch.",
    colors: {
      paper: "#faf7f0",
      canvas: "#f0ece3",
      ink: "#292720",
      muted: "#746f64",
      accent: "#696a52",
      line: "#dcd6ca",
      dark: "#292a24"
    }
  },
  categories: [
    {
      id: "kitchen", label: "Kitchen", title: "For the slow mornings",
      copy: "Pieces that make the everyday feel considered.",
      image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1000&q=85",
      imageAlt: "Soft daylight in a warm, natural kitchen"
    },
    {
      id: "table", label: "Table & serve", title: "Gather around",
      copy: "A setting for dinner, conversation, and one more cup.",
      image: "https://images.unsplash.com/photo-1600494448857-2efc758f4df4?auto=format&fit=crop&w=1000&q=85",
      imageAlt: "A thoughtfully arranged dining table"
    },
    {
      id: "home", label: "Around the home", title: "A softer space",
      copy: "Small finishing touches that feel like they belong.",
      image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=85",
      imageAlt: "Calm neutral interiors with tactile details"
    }
  ],
  products: [
    {
      id: "sunday-bowl", name: "Sunday stoneware bowl", category: "table",
      detail: "Stoneware · Hand-finished glaze", price: 2850, tag: "The table edit",
      description: "A generous everyday bowl for slow breakfasts, shared salads, and the everyday in between.",
      material: "Stoneware", dimensions: "Approx. 18 cm",
      photos: [
        { src: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=1000&q=85", alt: "A hand-finished stoneware bowl" },
        { src: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=1000&q=85", alt: "Close detail of ceramic glaze" }
      ],
      variants: [
        { id: "chalk", label: "Chalk", price: 2850, stock: 8 },
        { id: "sand", label: "Sand", price: 2850, stock: 6 }
      ]
    },
    {
      id: "linen-apron", name: "Everyday linen apron", category: "kitchen",
      detail: "Washed linen · Cross-back fit", price: 4650, tag: "For the kitchen",
      description: "A softly structured apron for the long lunch, the weeknight supper, and all the making in between.",
      material: "Linen", dimensions: "One size",
      photos: [
        { src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85", alt: "A warm natural textile in a home interior" }
      ],
      variants: [
        { id: "olive", label: "Olive", price: 4650, stock: 10 },
        { id: "oat", label: "Oat", price: 4650, stock: 7 }
      ]
    },
    {
      id: "water-carafe", name: "Stillwater glass carafe", category: "table",
      detail: "Clear glass · Easy-pour shape", price: 3400,
      description: "A gently rounded carafe that brings a little ceremony to the simplest thing on the table.",
      material: "Glass", dimensions: "Available in two sizes",
      photos: [
        { src: "https://images.unsplash.com/photo-1513558161293-cdaf765edfd7?auto=format&fit=crop&w=1000&q=85", alt: "Clear glassware for a considered table" }
      ],
      variants: [
        { id: "small", label: "650 ml", price: 3400, stock: 12 },
        { id: "large", label: "1 litre", price: 3950, stock: 8 }
      ]
    },
    {
      id: "walnut-board", name: "Good measure board", category: "kitchen",
      detail: "Walnut · Serving and prep board", price: 5900, tag: "A thoughtful gift",
      description: "A substantial board for chopping, sharing, and bringing everyone a little closer to the kitchen.",
      material: "Walnut", dimensions: "Two sizes",
      photos: [
        { src: "https://images.unsplash.com/photo-1530018607912-eff2daa1bac4?auto=format&fit=crop&w=1000&q=85", alt: "A wooden serving board on a kitchen counter" }
      ],
      variants: [
        { id: "small", label: "Small · 30 cm", price: 4900, stock: 5 },
        { id: "large", label: "Large · 45 cm", price: 5900, stock: 4 }
      ]
    },
    {
      id: "morning-mug", name: "Morning light mug", category: "kitchen",
      detail: "Glazed ceramic · Comfortable handle", price: 2200,
      description: "An easy, balanced mug made for the first quiet minutes of the day and the refills that follow.",
      material: "Stoneware", dimensions: "Approx. 300 ml",
      photos: [
        { src: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=1000&q=85", alt: "A ceramic mug in soft morning light" }
      ],
      variants: [
        { id: "sand", label: "Sand", price: 2200, stock: 10 },
        { id: "moss", label: "Moss", price: 2200, stock: 10 },
        { id: "clay", label: "Clay", price: 2200, stock: 8 }
      ]
    },
    {
      id: "market-tote", name: "The market tote", category: "home",
      detail: "Cotton canvas · Everyday carry", price: 1950,
      description: "Room for the market, the library, and all the things that turn a short outing into a long one.",
      material: "Cotton canvas", dimensions: "Approx. 38 × 42 cm",
      photos: [
        { src: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1000&q=85", alt: "A simple canvas carry-all" }
      ],
      variants: [
        { id: "natural", label: "Natural", price: 1950, stock: 20 },
        { id: "olive", label: "Olive", price: 1950, stock: 14 }
      ]
    },
    {
      id: "evening-candle", name: "The evening candle", category: "home",
      detail: "Soft fragrance · Cedar & fig", price: 2650,
      description: "A warm, layered scent to settle into the room as the day begins to slow.",
      material: "Plant wax", dimensions: "Approx. 45-hour burn",
      photos: [
        { src: "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=1000&q=85", alt: "A candle casting a warm evening glow" }
      ],
      variants: [
        { id: "cedar-fig", label: "Cedar & fig", price: 2650, stock: 12 },
        { id: "sandalwood", label: "Sandalwood", price: 2650, stock: 9 }
      ]
    },
    {
      id: "olive-jug", name: "Olive oil pourer", category: "kitchen",
      detail: "Glazed ceramic · Easy-pour spout", price: 3150,
      description: "A small, useful pourer that feels at home beside the stove or at the centre of the table.",
      material: "Stoneware", dimensions: "Approx. 250 ml",
      photos: [
        { src: "https://images.unsplash.com/photo-1572119865084-43c285814d63?auto=format&fit=crop&w=1000&q=85", alt: "A small ceramic serving vessel" }
      ],
      variants: [
        { id: "moss", label: "Moss", price: 3150, stock: 7 },
        { id: "chalk", label: "Chalk", price: 3150, stock: 7 }
      ]
    }
  ]
};
