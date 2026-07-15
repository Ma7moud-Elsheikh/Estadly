export type MenuItem = {
    id: string;
    name: string;
    priceEgp: number;
    image?: string;
};

export type MenuSectionData = {
    id: string;
    title: string;
    slug: 'fish' | 'shrimp' | 'mixed' | 'meals';
    items: MenuItem[];
};

export type GalleryImage = {
    src: string;
    alt: string;
    category: 'place' | 'dish' | 'menu';
};

export type Restaurant = {
    id: string;
    name: string;
    description: string;
    shortDescription: string;
    city: string;
    coverImage: string;
    heroImage: string;
    cuisineTags: string[];
    featured: boolean;
    whatsappNumber: string;
    menuSections: MenuSectionData[];
    gallery: GalleryImage[];
};

export const FOOD_CATEGORIES = [
    'Grilled',
    'Fried',
    'Shrimp',
    'Fish',
    'Mixed seafood',
    'Soups',
    'Sides'
] as const;

export const restaurants: Restaurant[] = [
    // Cairo Blue Lagoon Seafood
    {
        id: 'cairo-blue-lagoon',
        name: 'Blue Lagoon Seafood',
        shortDescription: 'Harbour-style plates in the heart of Cairo with charcoal grills.',
        description:
            "Blue Lagoon brings a calm, coastal rhythm to Cairo: crisp grills, buttery sauces, and daily specials meant for sharing. Friendly staff, fast pickup, and a menu that rotates with what's freshest.",
        city: 'Cairo',
        coverImage: '/images/restaurants/hero-coastal.jpg',
        heroImage: '/images/restaurants/hero-coastal.jpg',
        cuisineTags: ['Grilled', 'Fish', 'Mixed seafood'],
        featured: true,
        whatsappNumber: '201000000001',
        gallery: [
            {
                src: '/images/restaurants/hero-coastal.jpg',
                alt: 'Blue Lagoon Seafood restaurant interior — Cairo',
                category: 'place'
            },
            {
                src: '/images/restaurants/hero-coastal.jpg',
                alt: 'Cozy dining area at Blue Lagoon',
                category: 'place'
            },
            {
                src: '/images/restaurants/hero-coastal.jpg',
                alt: 'Grilled seabass with lemon herb — Blue Lagoon',
                category: 'dish'
            },
            {
                src: '/images/restaurants/hero-coastal.jpg',
                alt: 'Coastal mixed grill platter — calamari, shrimp, fish',
                category: 'dish'
            },
            {
                src: '/images/restaurants/hero-coastal.jpg',
                alt: 'Sizzling garlic prawns — Blue Lagoon',
                category: 'dish'
            },
            {
                src: '/images/restaurants/hero-coastal.jpg',
                alt: 'Blue Lagoon menu — fish section',
                category: 'menu'
            },
            {
                src: '/images/restaurants/hero-coastal.jpg',
                alt: 'Blue Lagoon menu — meals section',
                category: 'menu'
            }
        ],
        menuSections: [
            {
                id: 'bl-fish',
                title: 'Fish',
                slug: 'fish',
                items: [
                    {
                        id: 'bl-grilled-seabass',
                        name: 'Grilled whole seabass — lemon herb',
                        priceEgp: 380,
                        image: '/images/restaurants/hero-coastal.jpg'
                    },
                    {
                        id: 'bl-mullet',
                        name: 'Mullet fillet — dill butter',
                        priceEgp: 220,
                        image: '/images/restaurants/hero-coastal.jpg'
                    },
                    {
                        id: 'bl-salted',
                        name: 'Salt-baked gilt-head bream (for two)',
                        priceEgp: 620,
                        image: '/images/restaurants/hero-coastal.jpg'
                    },
                    {
                        id: 'bl-bluefish',
                        name: 'Bluefish tikka platter',
                        priceEgp: 195,
                        image: '/images/restaurants/hero-coastal.jpg'
                    }
                ]
            },
            {
                id: 'bl-shrimp',
                title: 'Shrimp',
                slug: 'shrimp',
                items: [
                    {
                        id: 'bl-garlic-prawns',
                        name: 'Sizzling garlic prawns',
                        priceEgp: 265,
                        image: '/images/restaurants/hero-coastal.jpg'
                    },
                    {
                        id: 'bl-fried-popcorn',
                        name: 'Fried popcorn shrimp — tartar dip',
                        priceEgp: 145,
                        image: '/images/restaurants/hero-coastal.jpg'
                    },
                    {
                        id: 'bl-shrimp-tag',
                        name: 'Shrimp tagine — light tomato broth',
                        priceEgp: 210,
                        image: '/images/restaurants/hero-coastal.jpg'
                    }
                ]
            },
            {
                id: 'bl-mixed',
                title: 'Mixed seafood',
                slug: 'mixed',
                items: [
                    {
                        id: 'bl-mixed-platter',
                        name: 'Coastal mixed grill (calamari, shrimp, fish)',
                        priceEgp: 420,
                        image: '/images/restaurants/hero-coastal.jpg'
                    },
                    {
                        id: 'bl-fruits-mer',
                        name: 'Fruits de mer — lemon & parsley',
                        priceEgp: 540,
                        image: '/images/restaurants/hero-coastal.jpg'
                    }
                ]
            },
            {
                id: 'bl-meals',
                title: 'Meals',
                slug: 'meals',
                items: [
                    {
                        id: 'bl-fisherman-rice',
                        name: "Fisherman's rice — tomato & shellfish",
                        priceEgp: 185,
                        image: '/images/restaurants/hero-coastal.jpg'
                    },
                    {
                        id: 'bl-sea-pasta',
                        name: 'Linguini — calamari puttanesca',
                        priceEgp: 175,
                        image: '/images/restaurants/hero-coastal.jpg'
                    },
                    {
                        id: 'bl-kids-plate',
                        name: 'Kids fish fingers & fries',
                        priceEgp: 95,
                        image: '/images/restaurants/hero-coastal.jpg'
                    }
                ]
            }
        ]
    },

    // Alexandria Harbour Table
    {
        id: 'alex-harbour-table',
        name: 'Harbour Table',
        shortDescription: 'Corniche classics with smoky grills and iced drinks.',
        description:
            "Where the breeze meets charcoal smoke. Harbour Table celebrates Alexandria's love for hearty plates, lemon-forward marinades, and generous sides for the whole table.",
        city: 'Alexandria',
        coverImage: '/images/restaurants/hero-coastal.jpg',
        heroImage: '/images/restaurants/hero-coastal.jpg',
        cuisineTags: ['Grilled', 'Fried', 'Mixed seafood'],
        featured: true,
        whatsappNumber: '201000000002',
        gallery: [
            {
                src: '/images/restaurants/hero-coastal.jpg',
                alt: 'Harbour Table restaurant — Alexandria Corniche',
                category: 'place'
            },
            {
                src: '/images/restaurants/hero-coastal.jpg',
                alt: 'Harbour Table open kitchen with charcoal grill',
                category: 'place'
            },
            {
                src: '/images/restaurants/hero-coastal.jpg',
                alt: 'Charred brill with cumin rub — Harbour Table',
                category: 'dish'
            },
            {
                src: '/images/restaurants/hero-coastal.jpg',
                alt: 'Clay pot seafood stew — Harbour Table',
                category: 'dish'
            },
            {
                src: '/images/restaurants/hero-coastal.jpg',
                alt: 'Calamari and shrimp skillet — Harbour Table',
                category: 'dish'
            },
            {
                src: '/images/restaurants/hero-coastal.jpg',
                alt: 'Harbour Table menu page',
                category: 'menu'
            }
        ],
        menuSections: [
            {
                id: 'ht-fish',
                title: 'Fish',
                slug: 'fish',
                items: [
                    {
                        id: 'ht-charred-brill',
                        name: 'Charred brill — cumin rub',
                        priceEgp: 340,
                        image: '/images/restaurants/hero-coastal.jpg'
                    },
                    {
                        id: 'ht-sardines',
                        name: 'Stuffed grilled sardines',
                        priceEgp: 120,
                        image: '/images/restaurants/hero-coastal.jpg'
                    }
                ]
            },
            {
                id: 'ht-shrimp',
                title: 'Shrimp',
                slug: 'shrimp',
                items: [
                    {
                        id: 'ht-butterfly',
                        name: 'Butterfly shrimp basket',
                        priceEgp: 160,
                        image: '/images/restaurants/hero-coastal.jpg'
                    },
                    {
                        id: 'ht-coconut',
                        name: 'Coconut crusted shrimp',
                        priceEgp: 155,
                        image: '/images/restaurants/hero-coastal.jpg'
                    }
                ]
            },
            {
                id: 'ht-mixed',
                title: 'Mixed seafood',
                slug: 'mixed',
                items: [
                    {
                        id: 'ht-mixed-pot',
                        name: 'Clay pot seafood stew',
                        priceEgp: 260,
                        image: '/images/restaurants/hero-coastal.jpg'
                    },
                    {
                        id: 'ht-fried-cal',
                        name: 'Calamari & shrimp skillet',
                        priceEgp: 230,
                        image: '/images/restaurants/hero-coastal.jpg'
                    }
                ]
            },
            {
                id: 'ht-meals',
                title: 'Meals',
                slug: 'meals',
                items: [
                    {
                        id: 'ht-sayadia',
                        name: 'Sayadia — spiced fish rice',
                        priceEgp: 165,
                        image: '/images/restaurants/hero-coastal.jpg'
                    },
                    {
                        id: 'ht-soup',
                        name: 'Shrimp bisque bowl',
                        priceEgp: 95,
                        image: '/images/restaurants/hero-coastal.jpg'
                    }
                ]
            }
        ]
    },

    // Tanta Beit El Samak
    {
        id: 'beit-el-samak-tanta',
        name: 'Beit El Samak Tanta',
        shortDescription: 'Fresh Egyptian seafood with traditional flavors and grilled specialties.',
        description:
            'Beit El Samak in Tanta offers fresh daily seafood prepared with authentic Egyptian recipes. Known for grilled fish, fried seafood, and rich tajin dishes, it\'s a go-to spot for seafood lovers in the city.',
        city: 'Tanta',
        coverImage: '/images/restaurants/hero-coastal.jpg',
        heroImage: '/images/restaurants/hero-coastal.jpg',
        cuisineTags: ['Grilled', 'Fried', 'Mixed seafood'],
        featured: true,
        whatsappNumber: '201000000003',
        gallery: [
            {
                src: '/images/restaurants/hero-coastal.jpg',
                alt: 'Beit El Samak Tanta — restaurant entrance',
                category: 'place'
            },
            {
                src: '/images/restaurants/hero-coastal.jpg',
                alt: 'Fresh fish display at Beit El Samak',
                category: 'place'
            },
            {
                src: '/images/restaurants/hero-coastal.jpg',
                alt: 'Grilled Tilapia (Samak Mashwi) — Beit El Samak',
                category: 'dish'
            },
            {
                src: '/images/restaurants/hero-coastal.jpg',
                alt: 'Mixed Seafood Platter — Beit El Samak Tanta',
                category: 'dish'
            },
            {
                src: '/images/restaurants/hero-coastal.jpg',
                alt: 'Sayadia Rice with Fish — Beit El Samak',
                category: 'dish'
            },
            {
                src: '/images/restaurants/hero-coastal.jpg',
                alt: 'Beit El Samak menu board',
                category: 'menu'
            }
        ],
        menuSections: [
            {
                id: 'bs-fish',
                title: 'Fish',
                slug: 'fish',
                items: [
                    {
                        id: 'bs-tilapia-grilled',
                        name: 'Grilled Tilapia (Samak Mashwi)',
                        priceEgp: 120,
                        image: '/images/restaurants/hero-coastal.jpg'
                    },
                    {
                        id: 'bs-mullet-fried',
                        name: 'Fried Mullet (Bouri Maqli)',
                        priceEgp: 130,
                        image: '/images/restaurants/hero-coastal.jpg'
                    }
                ]
            },
            {
                id: 'bs-shrimp',
                title: 'Shrimp',
                slug: 'shrimp',
                items: [
                    {
                        id: 'bs-shrimp-fried',
                        name: 'Fried Shrimp',
                        priceEgp: 220,
                        image: '/images/restaurants/hero-coastal.jpg'
                    },
                    {
                        id: 'bs-shrimp-grilled',
                        name: 'Grilled Shrimp',
                        priceEgp: 240,
                        image: '/images/restaurants/hero-coastal.jpg'
                    }
                ]
            },
            {
                id: 'bs-mixed',
                title: 'Mixed Seafood',
                slug: 'mixed',
                items: [
                    {
                        id: 'bs-seafood-platter',
                        name: 'Mixed Seafood Platter',
                        priceEgp: 300,
                        image: '/images/restaurants/hero-coastal.jpg'
                    },
                    {
                        id: 'bs-calamari',
                        name: 'Fried Calamari',
                        priceEgp: 200,
                        image: '/images/restaurants/hero-coastal.jpg'
                    }
                ]
            },
            {
                id: 'bs-meals',
                title: 'Meals',
                slug: 'meals',
                items: [
                    {
                        id: 'bs-sayadia',
                        name: 'Sayadia Rice with Fish',
                        priceEgp: 150,
                        image: '/images/restaurants/hero-coastal.jpg'
                    },
                    {
                        id: 'bs-seafood-soup',
                        name: 'Seafood Soup',
                        priceEgp: 100,
                        image: '/images/restaurants/hero-coastal.jpg'
                    }
                ]
            }
        ]
    }
];

export const cities = Array.from(new Set(restaurants.map((r) => r.city))).sort();

export type FoodCategory = (typeof FOOD_CATEGORIES)[number];

export function restaurantMatchesFoodFilter(r: Restaurant, category: string | null): boolean {
    if (!category || category === 'all') return true;
    if (category === 'Mixed seafood') {
        return r.cuisineTags.some((t) => t.toLowerCase().includes('mixed'));
    }
    return r.cuisineTags.includes(category as FoodCategory);
}

export function getRestaurantById(id: string): Restaurant | undefined {
    return restaurants.find((r) => r.id === id);
}
