document.addEventListener('DOMContentLoaded', function () {
  // Extensive product data with brands, specifications, and reviews
  const products = [
    {
      id: 1,
      brand: "trademore",
      name: "Elegant Floor Lamp",
      description: "A stunning floor lamp with a brass finish and hand-blown glass shade. Perfect for modern living rooms. Features a dimmable LED bulb (included) with three brightness settings.",
      price: 289.99,
      image: "assets/images/elegant lamp.jpg", // Image from Unsplash
      downloadUrl: "downloads/elegant-floor-lamp.pdf",
      rating: 4.7,
      reviewCount: 128,
      weight: "5.2 kg",
      dimensions: "160cm H × 30cm W × 30cm D",
      materials: "Brass, hand-blown glass, linen cord",
      colorOptions: ["Brass", "Black", "Nickel"],
      reviews: [
        {
          author: "Sarah J.",
          date: "2025-03-15",
          rating: 5,
          comment: "Absolutely love this lamp! The quality is exceptional and it provides perfect ambient lighting."
        },
        {
          author: "Michael T.",
          date: "2025-02-28",
          rating: 4,
          comment: "Beautiful design but the base is slightly heavier than expected. Still very happy with the purchase."
        }
      ]
    },
    {
      id: 2,
      brand: "luxurio",
      name: "Velvet Sofa Set",
      description: "Luxurious 3-seater sofa with premium velvet upholstery and solid oak legs. Available in multiple colors. Features high-density foam cushions and pocket-sprung seat support for ultimate comfort.",
      price: 1299.99,
      image: "assets/images/velvet sofa set.avif", // Image from Unsplash
      downloadUrl: "downloads/velvet-sofa.pdf",
      rating: 4.9,
      reviewCount: 87,
      weight: "85 kg",
      dimensions: "210cm W × 90cm D × 80cm H",
      materials: "100% polyester velvet, solid oak, high-density foam",
      colorOptions: ["Emerald Green", "Navy Blue", "Blush Pink", "Charcoal Gray"],
      reviews: [
        {
          author: "Emma L.",
          date: "2025-04-02",
          rating: 5,
          comment: "This sofa is the centerpiece of our living room. Incredibly comfortable and the velvet is so soft!"
        },
        {
          author: "David R.",
          date: "2025-03-22",
          rating: 4,
          comment: "Beautiful design but requires professional assembly. Worth the effort though."
        }
      ]
    },
    {
      id: 3,
      brand: "homely",
      name: "Rustic Wall Shelf",
      description: "Handcrafted wooden shelf with natural imperfections for a rustic charm. Perfect for displaying decor items, books, or plants. Each piece is unique with its own wood grain pattern.",
      price: 149.99,
      image: "assets/images/rustic wall shelf.png", // Image from Unsplash
      downloadUrl: "downloads/rustic-shelf.pdf",
      rating: 4.5,
      reviewCount: 64,
      weight: "3.8 kg",
      dimensions: "90cm W × 20cm D × 5cm H",
      materials: "Reclaimed pine wood, iron brackets",
      colorOptions: ["Natural", "Dark Walnut", "Whitewashed"],
      reviews: [
        {
          author: "Olivia P.",
          date: "2025-01-18",
          rating: 5,
          comment: "Love the character of this shelf! It adds warmth to my minimalist space."
        },
        {
          author: "James K.",
          date: "2024-12-05",
          rating: 4,
          comment: "Beautiful shelf but needed some light sanding on one edge. Still very happy."
        }
      ]
    },
    {
      id: 4,
      brand: "artisan",
      name: "Ceramic Table Lamp",
      description: "Artisan-crafted ceramic lamp with a soft linen shade. Creates a warm, ambient glow. The ceramic base is hand-thrown and glazed, making each piece slightly unique.",
      price: 179.99,
      image: "assets/images/ceramic table lamp.png", // Image from Unsplash
      downloadUrl: "downloads/ceramic-lamp.pdf",
      rating: 4.8,
      reviewCount: 93,
      weight: "2.5 kg",
      dimensions: "45cm H × 20cm W × 20cm D",
      materials: "Handcrafted ceramic, linen shade",
      colorOptions: ["White", "Terracotta", "Navy"],
      reviews: [
        {
          author: "Sophia M.",
          date: "2025-02-10",
          rating: 5,
          comment: "The craftsmanship is outstanding! It's become my favorite piece in the bedroom."
        },
        {
          author: "Robert H.",
          date: "2025-01-30",
          rating: 4,
          comment: "Beautiful lamp but the shade was slightly wrinkled upon arrival. Steam fixed it easily."
        }
      ]
    },
    {
      id: 5,
      brand: "urbancraft",
      name: "Industrial Coffee Table",
      description: "Modern coffee table with metal frame and reclaimed wood top. Combines industrial and rustic elements. The wood top features a live edge design with visible knots and grain.",
      price: 349.99,
      image: "assets/images/industrial coffe table.jpeg", // Image from Unsplash
      downloadUrl: "downloads/coffee-table.pdf",
      rating: 4.6,
      reviewCount: 112,
      weight: "22 kg",
      dimensions: "120cm W × 60cm D × 45cm H",
      materials: "Powder-coated steel, reclaimed oak",
      colorOptions: ["Black frame/natural wood", "Brass frame/dark wood"],
      reviews: [
        {
          author: "Jennifer W.",
          date: "2025-03-05",
          rating: 5,
          comment: "This table is stunning! The combination of metal and wood is perfect."
        },
        {
          author: "Thomas B.",
          date: "2025-02-18",
          rating: 4,
          comment: "Very sturdy but quite heavy. Make sure you have help moving it."
        }
      ]
    },
    {
      id: 6,
      brand: "trademore",
      name: "Mid-Century Armchair",
      description: "Classic mid-century design with walnut legs and premium leather upholstery. Features a contoured backrest for ergonomic support and button-tufted detailing.",
      price: 499.99,
      image: "assets/images/mid centurey arm chair.jpeg", // Image from Unsplash
      downloadUrl: "downloads/armchair.pdf",
      rating: 4.7,
      reviewCount: 76,
      weight: "18 kg",
      dimensions: "65cm W × 70cm D × 85cm H",
      materials: "Top-grain leather, solid walnut",
      colorOptions: ["Cognac", "Black", "Taupe"],
      reviews: [
        {
          author: "Amanda S.",
          date: "2025-01-22",
          rating: 5,
          comment: "The most comfortable chair I've ever owned. Worth every penny!"
        },
        {
          author: "Daniel P.",
          date: "2024-12-15",
          rating: 4,
          comment: "Beautiful chair but the leather requires regular conditioning."
        }
      ]
    },
    {
      id: 7,
      brand: "luxurio",
      name: "Crystal Chandelier",
      description: "Statement chandelier with hand-cut crystal elements and brass accents. For dining rooms and foyers. Features a dimmable LED light source with warm white to daylight color temperature adjustment.",
      price: 899.99,
      image: "assets/images/crystal chandelier.jpeg", // Image from Unsplash
      downloadUrl: "downloads/chandelier.pdf",
      rating: 4.9,
      reviewCount: 54,
      weight: "12.5 kg",
      dimensions: "60cm Diameter × 80cm H",
      materials: "Hand-cut crystal, brass, LED lighting",
      colorOptions: ["Brass", "Nickel"],
      reviews: [
        {
          author: "Elizabeth C.",
          date: "2025-02-28",
          rating: 5,
          comment: "This chandelier transformed our dining room! The crystals create beautiful light patterns."
        },
        {
          author: "William M.",
          date: "2025-01-10",
          rating: 4,
          comment: "Stunning but requires professional installation due to the weight."
        }
      ]
    },
    {
      id: 8,
      brand: "homely",
      name: "Knit Throw Blanket",
      description: "Chunky knit throw blanket made from 100% merino wool. Perfect for cozy winter nights. Hand-wash only to maintain softness and shape.",
      price: 89.99,
      image: "assets/images/knit throw blanket 2.jpeg", // Image from Unsplash
      downloadUrl: "downloads/blanket.pdf",
      rating: 4.6,
      reviewCount: 143,
      weight: "1.2 kg",
      dimensions: "150cm W × 200cm L",
      materials: "100% merino wool",
      colorOptions: ["Cream", "Gray", "Taupe", "Navy"],
      reviews: [
        {
          author: "Jessica T.",
          date: "2025-01-05",
          rating: 5,
          comment: "So soft and warm! It's become my favorite blanket for movie nights."
        },
        {
          author: "Richard L.",
          date: "2024-12-20",
          rating: 4,
          comment: "Beautiful blanket but sheds a bit initially. Gets better after a few washes."
        }
      ]
    },
    {
      id: 9,
      brand: "naturelo",
      name: "Live Edge Dining Table",
      description: "Stunning live edge dining table crafted from a single slab of walnut. Each table is unique with its natural edge and wood grain pattern. Seats 6-8 comfortably.",
      price: 2499.99,
      image: "assets/images/live edge dining table.jpeg", // Image from Unsplash
      downloadUrl: "downloads/dining-table.pdf",
      rating: 4.8,
      reviewCount: 42,
      weight: "95 kg",
      dimensions: "220cm W × 100cm D × 75cm H",
      materials: "Solid walnut, steel legs",
      colorOptions: ["Natural", "Dark Walnut"],
      reviews: [
        {
          author: "Benjamin F.",
          date: "2025-03-10",
          rating: 5,
          comment: "The craftsmanship is incredible! This is a true centerpiece for our home."
        },
        {
          author: "Victoria S.",
          date: "2025-02-15",
          rating: 4,
          comment: "Beautiful table but requires occasional oiling to maintain the finish."
        }
      ]
    },
    {
      id: 10,
      brand: "royalwood",
      name: "Carved Wooden Headboard",
      description: "Hand-carved wooden headboard with intricate floral motifs. Made from sustainably sourced mahogany with a rich, dark finish. Fits most standard bed frames.",
      price: 799.99,
      image: "assets/images/carved wooden headboard.jpeg", // Image from Unsplash
      downloadUrl: "downloads/headboard.pdf",
      rating: 4.7,
      reviewCount: 38,
      weight: "32 kg",
      dimensions: "180cm W × 120cm H",
      materials: "Solid mahogany, water-based finish",
      colorOptions: ["Dark Walnut", "Espresso"],
      reviews: [
        {
          author: "Nathaniel B.",
          date: "2025-01-25",
          rating: 5,
          comment: "Absolutely stunning craftsmanship. The carving details are exquisite."
        },
        {
          author: "Isabella R.",
          date: "2024-12-12",
          rating: 4,
          comment: "Heavier than expected - needed help to install but worth it for the quality."
        }
      ]
    },
    {
      id: 11,
      brand: "artisan",
      name: "Handwoven Jute Rug",
      description: "Eco-friendly jute rug handwoven by skilled artisans. Natural texture adds warmth to any space. Completely biodegradable and chemical-free.",
      price: 199.99,
      image: "assets/images/handwowen jut rug.jpeg", // Image from Unsplash
      downloadUrl: "downloads/jute-rug.pdf",
      rating: 4.5,
      reviewCount: 89,
      weight: "4.5 kg",
      dimensions: "160cm W × 230cm L",
      materials: "100% natural jute",
      colorOptions: ["Natural", "Light Beige"],
      reviews: [
        {
          author: "Christopher M.",
          date: "2025-02-05",
          rating: 4,
          comment: "Beautiful natural texture but not as soft as wool rugs. Great for high-traffic areas."
        },
        {
          author: "Patricia L.",
          date: "2024-11-30",
          rating: 5,
          comment: "Perfect for my eco-conscious home! The craftsmanship is evident."
        }
      ]
    },
    {
      id: 12,
      brand: "urbancraft",
      name: "Modular Bookshelf System",
      description: "Customizable bookshelf system with powder-coated steel frames and walnut shelves. Configure in multiple layouts to fit your space. Includes mounting hardware.",
      price: 599.99,
      image: "assets/images/modern bookshelf.jpeg", // Image from Unsplash
      downloadUrl: "downloads/bookshelf.pdf",
      rating: 4.6,
      reviewCount: 67,
      weight: "28 kg (per unit)",
      dimensions: "90cm W × 30cm D × 180cm H (per unit)",
      materials: "Powder-coated steel, walnut veneer",
      colorOptions: ["Black frame/walnut", "White frame/walnut"],
      reviews: [
        {
          author: "Gabriel S.",
          date: "2025-01-15",
          rating: 5,
          comment: "Love the flexibility! Created a perfect wall unit for my home office."
        },
        {
          author: "Melissa W.",
          date: "2024-12-22",
          rating: 4,
          comment: "Sturdy and stylish but assembly requires careful measurement."
        }
      ]
    },
    {
      id: 13,
      brand: "naturelo",
      name: "Bamboo Room Divider",
      description: "Sustainable bamboo room divider with hand-painted floral motifs. Provides privacy while allowing light to filter through. Lightweight yet stable.",
      price: 349.99,
      image: "assets/images/bamboo divider.jpeg", // Image from Unsplash
      downloadUrl: "downloads/divider.pdf",
      rating: 4.4,
      reviewCount: 52,
      weight: "8.5 kg",
      dimensions: "180cm W × 180cm H",
      materials: "Bamboo, non-toxic paint",
      colorOptions: ["Natural", "White", "Black"],
      reviews: [
        {
          author: "Eleanor R.",
          date: "2025-01-08",
          rating: 4,
          comment: "Beautiful and functional! Creates a lovely separation in my studio apartment."
        },
        {
          author: "Samuel K.",
          date: "2024-11-20",
          rating: 5,
          comment: "The craftsmanship is excellent and it was easy to assemble."
        }
      ]
    },
    {
      id: 14,
      brand: "royalwood",
      name: "Executive Desk",
      description: "Solid oak executive desk with leather inlay and brass hardware. Features two drawers with soft-close mechanisms and built-in cable management.",
      price: 1499.99,
      image: "https://cdn.burotime.com/Uploads/header%20gorselleri/move-operasyonel-header.jpg", // Image from Unsplash
      downloadUrl: "downloads/desk.pdf",
      rating: 4.8,
      reviewCount: 29,
      weight: "65 kg",
      dimensions: "180cm W × 80cm D × 75cm H",
      materials: "Solid oak, top-grain leather, brass",
      colorOptions: ["Dark Oak", "Natural Oak"],
      reviews: [
        {
          author: "Theodore W.",
          date: "2025-02-20",
          rating: 5,
          comment: "A true investment piece. The quality is exceptional in every detail."
        },
        {
          author: "Charlotte M.",
          date: "2025-01-12",
          rating: 4,
          comment: "Beautiful desk but quite heavy - needed two people to move it."
        }
      ]
    },
    {
      id: 15,
      brand: "artisan",
      name: "Handblown Glass Vase",
      description: "Unique handblown glass vase with organic shape and subtle color variations. Each piece is individually crafted by master glassblowers.",
      price: 129.99,
      image: "assets/images/handblown glass vase.jpeg", // Image from Unsplash
      downloadUrl: "downloads/vase.pdf",
      rating: 4.7,
      reviewCount: 113,
      weight: "1.8 kg",
      dimensions: "25cm W × 35cm H",
      materials: "Handblown glass",
      colorOptions: ["Aqua", "Amber", "Smoke"],
      reviews: [
        {
          author: "Margaret H.",
          date: "2025-01-30",
          rating: 5,
          comment: "Absolutely stunning! The color variations are mesmerizing."
        },
        {
          author: "Arthur C.",
          date: "2024-12-10",
          rating: 4,
          comment: "Beautiful vase but quite heavy for its size. Handle with care."
        }
      ]
    },
    {
      id: 16,
      brand: "urbancraft",
      name: "Industrial Bar Stool",
      description: "Adjustable height bar stool with cast iron base and distressed leather seat. Inspired by early 20th century factory furniture.",
      price: 249.99,
      image: "assets/images/industrial bar  stool.png", // Image from Unsplash
      downloadUrl: "downloads/stool.pdf",
      rating: 4.5,
      reviewCount: 78,
      weight: "9.5 kg",
      dimensions: "45cm W × 45cm D × 65-85cm H (adjustable)",
      materials: "Cast iron, top-grain leather",
      colorOptions: ["Black", "Brown"],
      reviews: [
        {
          author: "Harriet B.",
          date: "2025-02-15",
          rating: 5,
          comment: "Perfect for my kitchen island! Comfortable and stylish."
        },
        {
          author: "Frederick P.",
          date: "2024-11-28",
          rating: 4,
          comment: "Very sturdy but the leather was stiffer than expected initially."
        }
      ]
    },
    {
      id: 17,
      brand: "naturelo",
      name: "Rattan Armchair",
      description: "Handwoven rattan armchair with ergonomic design and thick cushion. Natural materials provide breathability in warm climates.",
      price: 399.99,
      image: "assets/images/rattan armchair.jpeg", // Image from Unsplash
      downloadUrl: "downloads/rattan-chair.pdf",
      rating: 4.6,
      reviewCount: 61,
      weight: "12 kg",
      dimensions: "70cm W × 75cm D × 90cm H",
      materials: "Natural rattan, cotton cushion",
      colorOptions: ["Natural", "Stained Walnut"],
      reviews: [
        {
          author: "Dorothy S.",
          date: "2025-01-18",
          rating: 5,
          comment: "So comfortable and breathable! Perfect for my sunroom."
        },
        {
          author: "George W.",
          date: "2024-12-05",
          rating: 4,
          comment: "Beautiful chair but requires occasional tightening of the rattan weave."
        }
      ]
    },
    {
      id: 18,
      brand: "royalwood",
      name: "Four Poster Bed",
      description: "Majestic four poster bed crafted from solid mahogany with hand-carved details. Includes canopy rods for fabric draping.",
      price: 2999.99,
      image: "assets/images/four poster bed.jpeg", // Image from Unsplash
      downloadUrl: "downloads/four-poster-bed.pdf",
      rating: 4.9,
      reviewCount: 34,
      weight: "120 kg",
      dimensions: "200cm W × 220cm L × 220cm H",
      materials: "Solid mahogany, brass hardware",
      colorOptions: ["Dark Mahogany", "Cherry"],
      reviews: [
        {
          author: "Beatrice L.",
          date: "2025-03-01",
          rating: 5,
          comment: "A dream come true! The craftsmanship is impeccable."
        },
        {
          author: "Albert R.",
          date: "2025-01-20",
          rating: 4,
          comment: "Absolutely stunning but requires a large bedroom due to its size."
        }
      ]
    },
    {
      id: 19,
      brand: "artisan",
      name: "Ceramic Dinnerware Set",
      description: "Hand-thrown ceramic dinnerware set with organic shapes and matte glaze. Includes dinner plates, salad plates, bowls, and mugs for four settings.",
      price: 279.99,
      image: "assets/images/ceramic dinner set.jpeg", // Image from Unsplash
      downloadUrl: "downloads/dinnerware.pdf",
      rating: 4.7,
      reviewCount: 97,
      weight: "8.2 kg (total set)",
      dimensions: "Dinner plate: 27cm diameter",
      materials: "Stoneware clay, food-safe glaze",
      colorOptions: ["Oatmeal", "Slate", "Sage"],
      reviews: [
        {
          author: "Clara B.",
          date: "2025-02-10",
          rating: 5,
          comment: "Every piece is unique and beautiful. Makes every meal special."
        },
        {
          author: "Louis M.",
          date: "2024-12-15",
          rating: 4,
          comment: "Lovely set but the bowls are slightly smaller than standard."
        }
      ]
    },
    {
      id: 20,
      brand: "urbancraft",
      name: "Wall Mounted Bike Rack",
      description: "Sleek wall-mounted bike rack with integrated shelf. Holds bike securely while displaying it as art. Made from powder-coated steel with rubberized contact points.",
      price: 149.99,
      image: "assets/images/wall mounted bike rak.jpg", // Image from Unsplash
      downloadUrl: "downloads/bike-rack.pdf",
      rating: 4.5,
      reviewCount: 82,
      weight: "3.8 kg",
      dimensions: "60cm W × 15cm D × 30cm H",
      materials: "Powder-coated steel, rubber",
      colorOptions: ["Black", "White", "Brass"],
      reviews: [
        {
          author: "Henry T.",
          date: "2025-01-25",
          rating: 5,
          comment: "Perfect solution for my small apartment! Looks great and holds the bike securely."
        },
        {
          author: "Agnes W.",
          date: "2024-11-30",
          rating: 4,
          comment: "Very sturdy but requires finding studs in the wall for proper installation."
        }
      ]
    },
    {
      id: 21,
      brand: "naturelo",
      name: "Teak Outdoor Lounge Chair",
      description: "Weather-resistant teak lounge chair with adjustable back. Naturally resistant to rot and insects. Includes thick outdoor cushions with Sunbrella fabric.",
      price: 499.99,
      image: "assets/images/teal outdoor lounge chair.jpeg", // Image from Unsplash
      downloadUrl: "downloads/lounge-chair.pdf",
      rating: 4.8,
      reviewCount: 47,
      weight: "18 kg",
      dimensions: "65cm W × 85cm D × 100cm H",
      materials: "Solid teak, Sunbrella fabric",
      colorOptions: ["Natural Teak", "Gray Cushion", "Blue Cushion"],
      reviews: [
        {
          author: "Edward B.",
          date: "2025-02-15",
          rating: 5,
          comment: "The most comfortable outdoor chair I've ever owned! Worth the investment."
        },
        {
          author: "Florence C.",
          date: "2024-12-20",
          rating: 4,
          comment: "Beautiful chair but quite heavy to move around the patio."
        }
      ]
    },
    {
      id: 22,
      brand: "royalwood",
      name: "Antique Style Mirror",
      description: "Hand-finished antique style mirror with distressed gold leaf frame. The mercury glass creates a soft, vintage reflection.",
      price: 599.99,
      image: "assets/images/wall mirror set.png", // Image from Unsplash
      downloadUrl: "downloads/mirror.pdf",
      rating: 4.7,
      reviewCount: 58,
      weight: "15 kg",
      dimensions: "120cm W × 150cm H",
      materials: "Mercury glass, gold leaf frame",
      colorOptions: ["Gold", "Silver"],
      reviews: [
        {
          author: "Violet S.",
          date: "2025-01-10",
          rating: 5,
          comment: "Stunning focal point for my entryway! The reflection has a beautiful soft quality."
        },
        {
          author: "Walter P.",
          date: "2024-11-25",
          rating: 4,
          comment: "Gorgeous mirror but requires careful handling during installation due to weight."
        }
      ]
    },
    {
      id: 23,
      brand: "artisan",
      name: "Handwoven Basket Set",
      description: "Set of three handwoven seagrass baskets in graduated sizes. Perfect for storage while adding natural texture to any room.",
      price: 89.99,
      image: "assets/images/handwoven basket set.jpeg", // Image from Unsplash
      downloadUrl: "downloads/baskets.pdf",
      rating: 4.6,
      reviewCount: 124,
      weight: "2.5 kg (total set)",
      dimensions: "Small: 25cm diameter, Medium: 35cm diameter, Large: 45cm diameter",
      materials: "Natural seagrass, cotton lining",
      colorOptions: ["Natural", "Dyed Indigo"],
      reviews: [
        {
          author: "Mabel H.",
          date: "2025-01-05",
          rating: 5,
          comment: "Beautiful craftsmanship! Use them for blankets, toys, and magazines."
        },
        {
          author: "Oscar W.",
          date: "2024-12-12",
          rating: 4,
          comment: "Lovely baskets but the largest one isn't quite as sturdy as the others."
        }
      ]
    },
    {
      id: 24,
      brand: "urbancraft",
      name: "Modular Sectional Sofa",
      description: "Contemporary modular sectional with premium fabric and memory foam cushions. Configure in multiple layouts to fit your space. Includes 5 pieces that can be arranged as needed.",
      price: 1999.99,
      image: "assets/images/modular sectional sofa.jpeg", // Image from Unsplash
      downloadUrl: "downloads/sectional.pdf",
      rating: 4.7,
      reviewCount: 63,
      weight: "45 kg per piece",
      dimensions: "Each piece: 90cm W × 90cm D × 80cm H",
      materials: "Performance fabric, memory foam, kiln-dried hardwood",
      colorOptions: ["Charcoal", "Navy", "Light Gray"],
      reviews: [
        {
          author: "Lillian D.",
          date: "2025-02-20",
          rating: 5,
          comment: "Incredibly comfortable and versatile! We've rearranged it three times already."
        },
        {
          author: "Clarence M.",
          date: "2025-01-15",
          rating: 4,
          comment: "Great sofa but the pieces are quite heavy to move around."
        }
      ]
    },
    {
      id: 25,
      brand: "naturelo",
      name: "Hanging Egg Chair",
      description: "Rattan hanging egg chair with thick cushion and weather-resistant fabric. Includes sturdy ceiling mount hardware for indoor or covered outdoor use.",
      price: 349.99,
      image: "assets/images/hanging egg chair.jpeg", // Image from Unsplash
      downloadUrl: "downloads/hanging-chair.pdf",
      rating: 4.8,
      reviewCount: 71,
      weight: "15 kg",
      dimensions: "90cm W × 110cm H",
      materials: "Rattan, polyester cushion",
      colorOptions: ["Natural", "Black", "White"],
      reviews: [
        {
          author: "Eugene S.",
          date: "2025-01-30",
          rating: 5,
          comment: "My favorite spot in the house! So comfortable for reading."
        },
        {
          author: "Agatha B.",
          date: "2024-12-18",
          rating: 4,
          comment: "Beautiful chair but requires professional installation for ceiling mount."
        }
      ]
    },
    {
      id: 26,
      brand: "royalwood",
      name: "Ornate Jewelry Armoire",
      description: "Hand-carved jewelry armoire with velvet-lined drawers and multiple storage compartments. Features a locking mechanism and full-length mirror.",
      price: 799.99,
      image: "assets/images/ornate jewelry armoire.jpeg", // Image from Unsplash
      downloadUrl: "downloads/armoire.pdf",
      rating: 4.9,
      reviewCount: 42,
      weight: "28 kg",
      dimensions: "50cm W × 35cm D × 150cm H",
      materials: "Solid mahogany, velvet lining, brass hardware",
      colorOptions: ["Dark Mahogany", "Cherry"],
      reviews: [
        {
          author: "Cornelia V.",
          date: "2025-02-05",
          rating: 5,
          comment: "Exquisite craftsmanship! Every detail is perfect for my jewelry collection."
        },
        {
          author: "Horace P.",
          date: "2024-12-22",
          rating: 4,
          comment: "Beautiful piece but the mirror arrived with minor scratches."
        }
      ]
    },
    {
      id: 27,
      brand: "artisan",
      name: "Hand-Painted Tiles",
      description: "Set of six hand-painted ceramic tiles with traditional motifs. Can be used as trivets, wall art, or incorporated into backsplashes. Each tile is unique.",
      price: 129.99,
      image: "assets/images/hand painted tiles.jpeg", // Image from Unsplash
      downloadUrl: "downloads/tiles.pdf",
      rating: 4.7,
      reviewCount: 88,
      weight: "3.2 kg (set of 6)",
      dimensions: "Each tile: 15cm × 15cm",
      materials: "Ceramic, lead-free glaze",
      colorOptions: ["Blue/White", "Terracotta", "Green/White"],
      reviews: [
        {
          author: "Irene D.",
          date: "2025-01-15",
          rating: 5,
          comment: "Stunning artwork! Using them as decorative trivets on my dining table."
        },
        {
          author: "Stanley W.",
          date: "2024-11-30",
          rating: 4,
          comment: "Beautiful tiles but not suitable for actual backsplash installation."
        }
      ]
    },
    {
      id: 28,
      brand: "urbancraft",
      name: "Adjustable Standing Desk",
      description: "Electric height-adjustable standing desk with memory presets. Features a spacious work surface and built-in cable management system.",
      price: 899.99,
      image: "assets/images/adjustable desk table.jpeg", // Image from Unsplash
      downloadUrl: "downloads/standing-desk.pdf",
      rating: 4.8,
      reviewCount: 56,
      weight: "42 kg",
      dimensions: "140cm W × 70cm D × 72-122cm H (adjustable)",
      materials: "Bamboo top, steel frame",
      colorOptions: ["Natural Bamboo", "Dark Bamboo"],
      reviews: [
        {
          author: "Bernard S.",
          date: "2025-02-10",
          rating: 5,
          comment: "Game-changer for my home office! The motor is whisper-quiet."
        },
        {
          author: "Edith W.",
          date: "2024-12-28",
          rating: 4,
          comment: "Excellent desk but assembly took longer than expected."
        }
      ]
    },
    {
      id: 29,
      brand: "naturelo",
      name: "Reclaimed Wood Console Table",
      description: "Console table crafted from reclaimed pine with visible nail holes and weathering for character. Features two drawers with antique brass pulls.",
      price: 499.99,
      image: "assets/images/reclaimed wood console table.jpeg", // Image from Unsplash
      downloadUrl: "downloads/console.pdf",
      rating: 4.6,
      reviewCount: 49,
      weight: "25 kg",
      dimensions: "120cm W × 40cm D × 80cm H",
      materials: "Reclaimed pine, antique brass",
      colorOptions: ["Weathered Gray", "Natural", "Whitewashed"],
      reviews: [
        {
          author: "Wallace R.",
          date: "2025-01-20",
          rating: 5,
          comment: "Full of character! The reclaimed wood tells a story."
        },
        {
          author: "Mildred H.",
          date: "2024-12-05",
          rating: 4,
          comment: "Beautiful table but one drawer was slightly misaligned."
        }
      ]
    },
    {
      id: 30,
      brand: "royalwood",
      name: "Hand-Carved Sideboard",
      description: "Exquisite sideboard with hand-carved floral motifs and inlaid marquetry. Features two glass-front cabinets and three spacious drawers.",
      price: 2499.99,
      image: "assets/images/hand carved sideboard.jpeg", // Image from Unsplash
      downloadUrl: "downloads/sideboard.pdf",
      rating: 4.9,
      reviewCount: 27,
      weight: "85 kg",
      dimensions: "180cm W × 50cm D × 90cm H",
      materials: "Solid mahogany, satinwood inlay",
      colorOptions: ["Dark Mahogany", "Cherry"],
      reviews: [
        {
          author: "Archibald C.",
          date: "2025-02-15",
          rating: 5,
          comment: "A true heirloom piece! The carving details are breathtaking."
        },
        {
          author: "Constance M.",
          date: "2025-01-05",
          rating: 4,
          comment: "Magnificent craftsmanship but requires climate control to prevent wood movement."
        }
      ]
    },
    {
      id: 31,
      brand: "artisan",
      name: "Macramé Wall Hanging",
      description: "Large hand-knotted macramé wall hanging with intricate patterns. Adds bohemian texture to any space. Made from 100% cotton rope.",
      price: 179.99,
      image: "assets/images/Macramé Wall Hanging.jpeg", // Image from Unsplash
      downloadUrl: "downloads/macrame.pdf",
      rating: 4.7,
      reviewCount: 92,
      weight: "2.8 kg",
      dimensions: "100cm W × 150cm H",
      materials: "100% cotton rope",
      colorOptions: ["Natural", "Ecru", "Black"],
      reviews: [
        {
          author: "Rosalind B.",
          date: "2025-01-25",
          rating: 5,
          comment: "Stunning focal point for my living room! The craftsmanship is impeccable."
        },
        {
          author: "Leonard W.",
          date: "2024-12-15",
          rating: 4,
          comment: "Beautiful piece but requires careful dusting to maintain."
        }
      ]
    },
    {
      id: 32,
      brand: "urbancraft",
      name: "Convertible Coffee Table",
      description: "Modern coffee table that converts to dining height with lift-top mechanism. Features hidden storage compartment and built-in USB ports.",
      price: 599.99,
      image: "assets/images/convertible coffe table.jpeg", // Image from Unsplash
      downloadUrl: "downloads/convertible-table.pdf",
      rating: 4.6,
      reviewCount: 74,
      weight: "32 kg",
      dimensions: "120cm W × 60cm D × 40-75cm H (adjustable)",
      materials: "Engineered wood, metal frame",
      colorOptions: ["Walnut", "White", "Black"],
      reviews: [
        {
          author: "Eleanor S.",
          date: "2025-02-05",
          rating: 5,
          comment: "Perfect for my small apartment! The height adjustment is smooth and sturdy."
        },
        {
          author: "Herbert P.",
          date: "2024-12-20",
          rating: 4,
          comment: "Great functionality but the finish scratches more easily than expected."
        }
      ]
    }
  ];

  let cart = []; // Initialize cart

  const productsContainer = document.getElementById('products-container');
  const brandButtons = document.querySelectorAll('.brand-btn');
  const modal = document.getElementById('productModal');
  const modalContent = document.getElementById('modalContent');
  const closeBtn = document.querySelector('.close-btn');
  const cartItemsContainer = document.getElementById('cart-items');
  const cartTotalEl = document.getElementById('cart-total');
  const cartCountEl = document.getElementById('cart-count'); // Correctly get the cart count element
  const cartSidebar = document.getElementById('cart-sidebar');
  const cartToggleBtn = document.getElementById('cart-toggle-btn');
  const cartCloseBtn = document.getElementById('cart-close-btn');
  const checkoutBtn = document.getElementById('checkout-btn');
  const dropdownContent = document.querySelector('.dropdown-content');


  // Function to render products based on current filter
  function renderProducts(filterBrand = 'all') {
    productsContainer.innerHTML = ''; // Clear existing products

    const filteredProducts = filterBrand === 'all'
      ? products
      : products.filter(product => product.brand === filterBrand);

    if (filteredProducts.length === 0) {
      productsContainer.innerHTML = '<p class="loading">No products found for this brand.</p>';
      return;
    }

    filteredProducts.forEach(product => {
      const productCard = document.createElement('div');
      productCard.className = 'product-card';
      productCard.setAttribute('data-brand', product.brand);

      // Generate star rating HTML
      const starsFull = Math.floor(product.rating);
      const hasHalfStar = product.rating % 1 >= 0.5;
      let starsHTML = '';

      for (let i = 0; i < 5; i++) {
        if (i < starsFull) {
          starsHTML += '<i class="fas fa-star"></i>';
        } else if (i === starsFull && hasHalfStar) {
          starsHTML += '<i class="fas fa-star-half-alt"></i>';
        } else {
          starsHTML += '<i class="far fa-star"></i>';
        }
      }

      productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
              <span class="product-brand">${product.brand.charAt(0).toUpperCase() + product.brand.slice(1)}</span>
              <h3 class="product-name">${product.name}</h3>
              <p class="product-description">${product.description.substring(0, 100)}...</p>
              <div class="product-price">$${product.price.toFixed(2)}</div>
              <div class="product-rating">
                <div class="stars">${starsHTML}</div>
                <span class="rating-count">(${product.reviewCount})</span>
              </div>
              <div class="product-actions">
                <button class="btn btn-secondary view-btn" data-id="${product.id}">View Details</button>
                <button class="btn btn-primary add-cart-btn" data-id="${product.id}">Add to Cart</button>
              </div>
            </div>
          `;

      productsContainer.appendChild(productCard);
    });

    // Add event listeners to the new buttons
    document.querySelectorAll('.view-btn').forEach(btn => {
      btn.addEventListener('click', function () {
        const productId = parseInt(this.getAttribute('data-id'));
        openProductModal(productId);
      });
    });

    document.querySelectorAll('.add-cart-btn').forEach(btn => {
      btn.addEventListener('click', function () {
        const productId = parseInt(this.getAttribute('data-id'));
        addToCart(productId);
      });
    });
  }

  // Function to open product modal with details
  function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    // Generate star rating HTML for modal
    const starsFull = Math.floor(product.rating);
    const hasHalfStar = product.rating % 1 >= 0.5;
    let starsHTML = '';

    for (let i = 0; i < 5; i++) {
      if (i < starsFull) {
        starsHTML += '<i class="fas fa-star"></i>';
      } else if (i === starsFull && hasHalfStar) {
        starsHTML += '<i class="fas fa-star-half-alt"></i>';
      } else {
        starsHTML += '<i class="far fa-star"></i>';
      }
    }

    // Generate reviews HTML
    let reviewsHTML = '';
    product.reviews.forEach(review => {
      let reviewStars = '';
      for (let i = 0; i < 5; i++) {
        reviewStars += i < review.rating
          ? '<i class="fas fa-star"></i>'
          : '<i class="far fa-star"></i>';
      }

      reviewsHTML += `
            <div class="review">
              <div class="review-header">
                <span class="review-author">${review.author}</span>
                <span class="review-date">${review.date}</span>
              </div>
              <div class="stars">${reviewStars}</div>
              <p>${review.comment}</p>
            </div>
          `;
    });

    modalContent.innerHTML = `
          <div class="product-detail">
            <div style="display: flex; margin-bottom: 20px; gap: 20px;">
              <img src="${product.image}" alt="${product.name}" style="width: 300px; height: auto; object-fit: cover; border-radius: 5px;">
              <div>
                <h2 style="color: var(--primary-color); margin-bottom: 10px;">${product.name}</h2>
                <p style="color: var(--secondary-color); font-weight: 600; margin-bottom: 10px;">Brand: ${product.brand.charAt(0).toUpperCase() + product.brand.slice(1)}</p>
                <div class="product-rating" style="margin-bottom: 15px;">
                  <div class="stars">${starsHTML}</div>
                  <span class="rating-count">${product.rating} (${product.reviewCount} reviews)</span>
                </div>
                <h3 style="color: var(--accent-color); margin-bottom: 20px; font-size: 1.5rem;">$${product.price.toFixed(2)}</h3>
                <button class="btn btn-primary" id="downloadSpecs" style="margin-bottom: 20px;">Download Product Specifications</button>
                <button class="btn btn-primary add-cart-btn-modal" data-id="${product.id}" style="width: 100%;">Add to Cart</button>
              </div>
            </div>

            <div>
              <h3 style="border-bottom: 1px solid #ddd; padding-bottom: 10px; margin-bottom: 15px;">Product Description</h3>
              <p style="margin-bottom: 20px;">${product.description}</p>
            </div>

            <div>
              <h3 style="border-bottom: 1px solid #ddd; padding-bottom: 10px; margin-bottom: 15px;">Specifications</h3>
              <table class="specs-table">
                <tr>
                  <th>Brand</th>
                  <td>${product.brand.charAt(0).toUpperCase() + product.brand.slice(1)}</td>
                </tr>
                <tr>
                  <th>Weight</th>
                  <td>${product.weight}</td>
                </tr>
                <tr>
                  <th>Dimensions</th>
                  <td>${product.dimensions}</td>
                </tr>
                <tr>
                  <th>Materials</th>
                  <td>${product.materials}</td>
                </tr>
                <tr>
                  <th>Color Options</th>
                  <td>${product.colorOptions.join(', ')}</td>
                </tr>
              </table>
            </div>

            <div>
              <h3 style="border-bottom: 1px solid #ddd; padding-bottom: 10px; margin-bottom: 15px;">Customer Reviews</h3>
              ${reviewsHTML}
            </div>
          </div>
        `;

    // Add download button event
    document.getElementById('downloadSpecs').addEventListener('click', function () {
      console.log(`Downloading product specifications for ${product.name}`);
      // In a real scenario, you'd trigger a file download here.
      window.location.href = product.downloadUrl; // This line was commented out in the original, enabling for demonstration
    });

    // Add cart button event for modal
    document.querySelector('.add-cart-btn-modal').addEventListener('click', function () {
      addToCart(productId);
    });

    modal.style.display = 'block';
  }

  // Close modal when clicking the X or outside
  closeBtn.addEventListener('click', function () {
    modal.style.display = 'none';
  });

  window.addEventListener('click', function (event) {
    if (event.target === modal) {
      modal.style.display = 'none';
    }
  });

  // Add to cart function
  function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
      existingItem.quantity++;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: 1
      });
    }

    updateCart(); // Call updateCart to re-render the cart and update counts
    openCartSidebar(); // Open the cart sidebar when an item is added
  }

  // Update cart display and counts
  function updateCart() {
    cartItemsContainer.innerHTML = ''; // Clear existing items

    if (cart.length === 0) {
      cartItemsContainer.innerHTML = '<p class="empty-cart-message">Your cart is empty</p>';
      cartTotalEl.textContent = 'Total: $0.00';
      checkoutBtn.disabled = true;
      cartCountEl.textContent = '0';
      return;
    }

    let total = 0;

    cart.forEach(item => {
      const cartItemEl = document.createElement('div');
      cartItemEl.className = 'cart-item';

      cartItemEl.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="cart-item-img">
            <div class="cart-item-details">
              <div class="cart-item-name">${item.name}</div>
              <div class="cart-item-price">$${(item.price * item.quantity).toFixed(2)}</div>
              <div class="cart-item-quantity">
                <button class="quantity-btn decrease" data-id="${item.id}">-</button>
                <span class="quantity-value">${item.quantity}</span>
                <button class="quantity-btn increase" data-id="${item.id}">+</button>
                <button class="remove-item" data-id="${item.id}"><i class="fas fa-trash"></i></button>
              </div>
            </div>
          `;

      cartItemsContainer.appendChild(cartItemEl);
      total += item.price * item.quantity;
    });

    cartTotalEl.textContent = `Total: $${total.toFixed(2)}`;
    checkoutBtn.disabled = false;
    cartCountEl.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);

    // Add event listeners to quantity buttons and remove buttons (delegated)
    cartItemsContainer.querySelectorAll('.decrease').forEach(btn => {
      btn.addEventListener('click', function () {
        const productId = parseInt(this.getAttribute('data-id'));
        decreaseQuantity(productId);
      });
    });

    cartItemsContainer.querySelectorAll('.increase').forEach(btn => {
      btn.addEventListener('click', function () {
        const productId = parseInt(this.getAttribute('data-id'));
        increaseQuantity(productId);
      });
    });

    cartItemsContainer.querySelectorAll('.remove-item').forEach(btn => {
      btn.addEventListener('click', function () {
        const productId = parseInt(this.getAttribute('data-id'));
        removeFromCart(productId);
      });
    });
  }

  // Decrease item quantity
  function decreaseQuantity(productId) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;

    if (item.quantity > 1) {
      item.quantity--;
    } else {
      cart = cart.filter(item => item.id !== productId);
    }
    updateCart();
  }

  // Increase item quantity
  function increaseQuantity(productId) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;

    item.quantity++;
    updateCart();
  }

  // Remove item from cart
  function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
  }

  // Brand filter functionality (buttons below H1)
  brandButtons.forEach(button => {
    button.addEventListener('click', function () {
      // Remove active class from all buttons
      brandButtons.forEach(btn => btn.classList.remove('active'));
      // Add active class to clicked button
      this.classList.add('active');

      // Filter products
      renderProducts(this.getAttribute('data-brand'));
    });
  });

  // Shop dropdown filter functionality
  dropdownContent.addEventListener('click', function (event) {
    if (event.target.tagName === 'A' && event.target.hasAttribute('data-brand')) {
      event.preventDefault(); // Prevent default link behavior
      const selectedBrand = event.target.getAttribute('data-brand');

      // Update active state of the main brand filter buttons
      brandButtons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-brand') === selectedBrand) {
          btn.classList.add('active');
        }
      });

      renderProducts(selectedBrand);
    }
  });


  // Cart sidebar toggle functionality
  cartToggleBtn.addEventListener('click', () => {
    const isOpen = cartSidebar.classList.contains('open');
    toggleCartSidebar(!isOpen);
  });

  cartCloseBtn.addEventListener('click', () => {
    toggleCartSidebar(false);
  });

  cartSidebar.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      toggleCartSidebar(false);
    }
  });

  function toggleCartSidebar(open) {
    if (open) {
      cartSidebar.classList.add('open');
      cartToggleBtn.setAttribute('aria-expanded', 'true');
      cartSidebar.focus();
    } else {
      cartSidebar.classList.remove('open');
      cartToggleBtn.setAttribute('aria-expanded', 'false');
      cartToggleBtn.focus();
    }
  }

  function openCartSidebar() {
    toggleCartSidebar(true);
  }

  // Checkout button functionality
  checkoutBtn.addEventListener('click', () => {
    console.log('Your order has been submitted, hope to see you again');
    // In a real application, you'd process the order here.
    // For now, we'll just clear the cart and give a message.
    cart = []; // Clear the cart
    updateCart(); // Update the cart display
    toggleCartSidebar(false); // Close the cart sidebar
    // You might want to show a more user-friendly confirmation message here.
  });

  // Initial render of products and cart
  renderProducts();
  updateCart(); // Call updateCart to initialize the cart display and count
});