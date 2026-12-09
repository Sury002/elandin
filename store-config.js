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
    announcement: "A considered home begins with the everyday",
    heroEyebrow: "A home, thoughtfully gathered",
    heroTitle: "Everyday,<br><em>considered.</em>",
    heroCopy: "Objects for the small rituals that make a life feel like your own.",
    heroImage: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2200&q=88",
    heroImageAlt: "A quiet, sunlit living space with natural textures",
    introEyebrow: "Less, but with feeling",
    introTitle: "A sense of home is<br><em>made of little things.</em>",
    introCopy: "A ceramic cup in your favourite light. Linen that softens with every wash. Pieces selected to be useful, beautiful, and quietly at home in your everyday.",
    storyImage: "https://images.unsplash.com/photo-1603199506016-b9a594b593c0?auto=format&fit=crop&w=1400&q=85",
    storyImageAlt: "Natural textures and carefully chosen home details",
    storyTitle: "Keep what<br>feels <em>meaningful.</em>",
    storyCopy: "We believe the best objects do more than fill a room. They earn their place, gather memories, and make ordinary moments feel a little more considered.",
    collectionEyebrow: "The Elandin collection",
    collectionTitle: "Objects to live with.",
    previewNotice: "Preview collection · Product names, photos, prices and options are sample content",
    newsletterHeading: "A note for<br>your home.",
    colors: {
      paper: "#f7f4ee",
      canvas: "#eeeae1",
      ink: "#292720",
      muted: "#777267",
      accent: "#74745f",
      line: "#ded9cf",
      dark: "#282923"
    }
  },
  categories: [
    { id: "kitchen", label: "Kitchen" },
    { id: "table", label: "Table & serve" },
    { id: "home", label: "Around the home" }
  ],
  products: [
    {
      id: "sunday-bowl", name: "The Sunday bowl", category: "table",
      detail: "Hand-finished stoneware · Chalk", price: 2850,
      description: "A generous everyday bowl for slow breakfasts, shared salads, and the everyday in between.",
      material: "Stoneware", dimensions: "Approx. 18 cm",
      photos: [
        { src: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=1000&q=85", alt: "Hand-finished ceramic bowl" },
        { src: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=1000&q=85", alt: "Stoneware details" }
      ],
      variants: [
        { id: "chalk", label: "Chalk", price: 2850, stock: 8 },
        { id: "sand", label: "Sand", price: 2850, stock: 6 }
      ],
      tag: "Elandin favourite"
    },
    {
      id: "linen-apron", name: "Everyday linen apron", category: "kitchen",
      detail: "Washed linen · Olive", price: 4650,
      description: "Soft, lived-in linen with a comfortable cross-back fit for long afternoons in the kitchen.",
      material: "Washed linen", dimensions: "One size",
      photos: [
        { src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85", alt: "Natural linen in a warm home" }
      ],
      variants: [
        { id: "olive", label: "Olive", price: 4650, stock: 10 },
        { id: "oat", label: "Oat", price: 4650, stock: 7 }
      ],
      tag: "Small batch"
    },
    {
      id: "glass-carafe", name: "Ritual glass carafe", category: "table",
      detail: "Recycled glass · Clear", price: 3400,
      description: "A softly sculpted carafe that makes water on the table feel like a small occasion.",
      material: "Recycled glass", dimensions: "Approx. 800 ml",
      photos: [
        { src: "https://images.unsplash.com/photo-1513558161293-cdaf765edfd7?auto=format&fit=crop&w=1000&q=85", alt: "Glassware for the table" }
      ],
      variants: [{ id: "clear", label: "Clear", price: 3400, stock: 12 }]
    },
    {
      id: "walnut-board", name: "Good measure board", category: "kitchen",
      detail: "Solid walnut · Natural", price: 5900,
      description: "A sturdy board for chopping, serving, and bringing everyone to the counter.",
      material: "Walnut", dimensions: "Approx. 30 × 45 cm",
      photos: [
        { src: "https://images.unsplash.com/photo-1530018607912-eff2daa1bac4?auto=format&fit=crop&w=1000&q=85", alt: "Wooden board on a kitchen counter" }
      ],
      variants: [
        { id: "small", label: "Small · 30 cm", price: 4900, stock: 5 },
        { id: "large", label: "Large · 45 cm", price: 5900, stock: 4 }
      ],
      tag: "A thoughtful gift"
    },
    {
      id: "morning-mug", name: "Morning light mug", category: "kitchen",
      detail: "Hand-glazed ceramic · Sand", price: 2200,
      description: "A balanced everyday mug with a tactile glaze and a shape made to settle into your hands.",
      material: "Glazed stoneware", dimensions: "Approx. 300 ml",
      photos: [
        { src: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=1000&q=85", alt: "Ceramic mug in warm morning light" }
      ],
      variants: [
        { id: "sand", label: "Sand", price: 2200, stock: 10 },
        { id: "moss", label: "Moss", price: 2200, stock: 10 },
        { id: "clay", label: "Clay", price: 2200, stock: 8 }
      ]
    },
    {
      id: "market-tote", name: "The market tote", category: "home",
      detail: "Cotton canvas · Natural", price: 1950,
      description: "A roomy carry-all for market mornings, library books, and the little things you take along.",
      material: "Cotton canvas", dimensions: "Approx. 38 × 42 cm",
      photos: [
        { src: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1000&q=85", alt: "Canvas tote bag" }
      ],
      variants: [
        { id: "natural", label: "Natural", price: 1950, stock: 20 },
        { id: "olive", label: "Olive", price: 1950, stock: 14 }
      ]
    },
    {
      id: "gathering-candle", name: "Gathering candle", category: "home",
      detail: "Plant wax · Cedar & fig", price: 2650,
      description: "A warm, quietly layered scent for dinners that linger and evenings at home.",
      material: "Plant-based wax", dimensions: "Approx. 45-hour burn",
      photos: [
        { src: "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=1000&q=85", alt: "A softly glowing candle at home" }
      ],
      variants: [
        { id: "cedar-fig", label: "Cedar & fig", price: 2650, stock: 12 },
        { id: "sandalwood", label: "Sandalwood", price: 2650, stock: 9 }
      ],
      tag: "New arrival"
    },
    {
      id: "olive-jug", name: "Little olive oil jug", category: "kitchen",
      detail: "Glazed stoneware · Moss", price: 3150,
      description: "A small pourer that looks at home beside the stove or in the middle of the table.",
      material: "Glazed stoneware", dimensions: "Approx. 250 ml",
      photos: [
        { src: "https://images.unsplash.com/photo-1572119865084-43c285814d63?auto=format&fit=crop&w=1000&q=85", alt: "Stoneware serving jug" }
      ],
      variants: [
        { id: "moss", label: "Moss", price: 3150, stock: 7 },
        { id: "chalk", label: "Chalk", price: 3150, stock: 7 }
      ]
    }
  ]
};
