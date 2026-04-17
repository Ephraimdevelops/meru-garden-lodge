export interface Room {
    slug: string;
    name: string;
    tagline: string;
    price: number;
    priceLabel: string;
    heroImage: string;
    images: string[];
    description: string[];
    highlights: string[];
    amenities: string[];
    capacity: string;
    bedType: string;
    size: string;
    view: string;
}

export const rooms: Room[] = [
    {
        slug: "garden-view-studio",
        name: "Garden View Studio",
        tagline: "Wake up to birdsong and mountain light",
        price: 85,
        priceLabel: "from $85 per night",
        heroImage: "/images/lodge/room-interior.png",
        images: [
            "/images/lodge/room-interior.png",
            "/images/lodge/hero-garden.png",
            "/images/lodge/pool-mountain.png",
            "/images/lodge/coffee-tour.png",
        ],
        description: [
            "The Garden View Studio is designed for travelers who crave space, serenity, and a genuine connection to nature. Step through your private entrance and into a room that opens directly onto the lodge's lush tropical gardens.",
            "Floor-to-ceiling windows frame views of banana palms, coffee bushes, and — on clear mornings — the majestic peak of Mount Meru. The interiors blend modern comfort with locally sourced materials: warm wood finishes, handwoven textiles, and soft-toned earth palettes.",
            "Each studio features a spacious layout with a dedicated seating area, a work desk for digital nomads and travel planners, and a private bathroom with reliable hot water and premium toiletries. The mini kitchenette allows for light, flexible living — perfect for extended stays.",
        ],
        highlights: [
            "Direct garden access with private entrance",
            "Uninterrupted views of Mount Meru",
            "Spacious layout with seating and work areas",
            "B&B basis with full breakfast included",
        ],
        amenities: [
            "Air Conditioning",
            "Hot Shower",
            "King-Size Bed",
            "Private Bathroom",
            "Mini Kitchenette",
            "Microwave & Kettle",
            "Reading Desk",
            "Wardrobe",
            "Mosquito Net",
            "Daily Housekeeping",
            "Free Wi-Fi",
            "Garden Terrace",
        ],
        capacity: "2 Adults",
        bedType: "King-Size Double Bed",
        size: "32 m²",
        view: "Garden & Mountain View",
    },
    {
        slug: "mount-meru-suite",
        name: "Mount Meru Suite",
        tagline: "Our finest room, inspired by the mountain itself",
        price: 95,
        priceLabel: "from $95 per night",
        heroImage: "/images/lodge/pool-mountain.png",
        images: [
            "/images/lodge/pool-mountain.png",
            "/images/lodge/room-interior.png",
            "/images/lodge/hero-garden.png",
            "/images/lodge/culture-corner.png",
        ],
        description: [
            "The Mount Meru Suite is our signature accommodation — a generous, sunlit space that pays homage to the volcanic peak that defines our skyline. It's the perfect choice for honeymooners, families, or anyone who wants a little extra luxury during their Tanzanian journey.",
            "The suite features two distinct zones: a spacious sleeping area with premium bedding and blackout curtains for deep rest, and a comfortable lounge with a sofa, coffee table, and reading nook. The private bathroom is beautifully appointed with both a rain shower and a soaking tub.",
            "Step out onto your private balcony and take in panoramic views of the gardens, the pool, and Mount Meru towering beyond. In the evening, the sunset paints the mountain in shades of gold and purple — a spectacle best enjoyed from your own private vantage point.",
        ],
        highlights: [
            "Panoramic balcony with Mount Meru views",
            "Separate lounge and sleeping areas",
            "Premium bathroom with rain shower & tub",
            "Priority access to pool and garden dining",
        ],
        amenities: [
            "Air Conditioning",
            "Rain Shower & Soaking Tub",
            "King-Size Bed + Sofa Bed",
            "Private Balcony",
            "Mini Kitchenette",
            "Microwave & Kettle",
            "Flat-Screen TV",
            "Reading Nook",
            "Wardrobe & Safe",
            "Mosquito Net",
            "Daily Housekeeping",
            "Free Wi-Fi",
        ],
        capacity: "2 Adults + 1 Child",
        bedType: "King-Size + Sofa Bed",
        size: "42 m²",
        view: "Panoramic Mountain & Pool View",
    },
    {
        slug: "heritage-room",
        name: "Heritage Room",
        tagline: "Where Meru tradition meets modern comfort",
        price: 75,
        priceLabel: "from $75 per night",
        heroImage: "/images/lodge/hero-garden.png",
        images: [
            "/images/lodge/hero-garden.png",
            "/images/lodge/culture-corner.png",
            "/images/lodge/room-interior.png",
            "/images/lodge/coffee-tour.png",
        ],
        description: [
            "The Heritage Room is a tribute to the rich cultural traditions of the Meru people. Every detail — from the handcrafted wooden headboard to the locally woven wall hangings — tells a story of craftsmanship, heritage, and community.",
            "This cozy yet spacious room is ideal for solo travelers, couples on a budget, or adventurers who spend their days exploring and need a peaceful, well-appointed base at night. The room opens onto a shaded courtyard with garden seating.",
            "Despite its traditional aesthetic, the Heritage Room is fully modern: reliable air conditioning, hot water, a comfortable double bed with premium bedding, and a compact kitchenette for light meals. It's authenticity without compromise.",
        ],
        highlights: [
            "Handcrafted Meru cultural décor",
            "Courtyard access with garden seating",
            "Best value with full B&B included",
            "Perfect pre/post safari base",
        ],
        amenities: [
            "Air Conditioning",
            "Hot Shower",
            "Double Bed",
            "Private Bathroom",
            "Mini Kitchenette",
            "Kettle & Basic Utensils",
            "Reading Table",
            "Wardrobe",
            "Mosquito Net",
            "Daily Housekeeping",
            "Free Wi-Fi",
            "Courtyard Access",
        ],
        capacity: "2 Adults",
        bedType: "Queen-Size Double Bed",
        size: "26 m²",
        view: "Garden Courtyard View",
    },
];

export function getRoomBySlug(slug: string): Room | undefined {
    return rooms.find((r) => r.slug === slug);
}

export function getOtherRooms(currentSlug: string): Room[] {
    return rooms.filter((r) => r.slug !== currentSlug);
}
