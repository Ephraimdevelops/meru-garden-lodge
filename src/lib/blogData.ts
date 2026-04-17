export interface BlogPost {
    title: string;
    slug: string;
    excerpt: string;
    content: string;
    date: string;
    dateISO: string;
    image: string;
    category: string;
    author: string;
    readTime: string;
    tags: string[];
}

export const blogPosts: BlogPost[] = [
    {
        title: "A Guide to the Meru Coffee Experience",
        slug: "meru-coffee-experience",
        excerpt: "Discover the journey from bean to cup right in our lush lodge gardens. A morning ritual rooted in the volcanic soil of Mount Meru.",
        content: `
            <p>There's something almost sacred about coffee at the foot of Mount Meru. The rich volcanic soil, the morning mist that rolls down the slopes, and the careful hands of local farmers — all converge to create one of Tanzania's most celebrated brews.</p>
            
            <h2>From Seed to Cup</h2>
            <p>At Meru Garden Lodge, our coffee experience begins right in the garden. We partner with local Meru coffee cooperatives who practice sustainable, shade-grown cultivation. Guests walk through the coffee nursery, learning about the lifecycle of the Arabica plant — from the delicate white blossoms to the ripe red cherries that signal harvest time.</p>
            
            <p>The process is deeply hands-on. Visitors pick their own cherries, pulp them by hand, and watch as the beans are washed and sun-dried on traditional raised beds. It's a tactile, aromatic experience that connects you to the land in a way no café ever could.</p>
            
            <h2>The Roasting Ceremony</h2>
            <p>The highlight of the experience is the roasting ceremony. Over an open flame, our host gently turns the beans in a traditional clay pan. The scent —  rich, earthy, with hints of chocolate and citrus — fills the air. You'll learn to read the color of the roast: light for bright acidity, dark for bold, smoky depth.</p>
            
            <p>Finally, the beans are ground using a wooden mortar and pestle, brewed in a traditional jebena-style pot, and served black or with a touch of local honey. It's not just coffee — it's a conversation with the culture.</p>
            
            <h2>Why It Matters</h2>
            <p>Coffee is more than a crop in this region — it's a cultural identity. The Meru people have cultivated coffee for generations, and by participating in this experience, guests directly support the livelihoods of local farming families. Every cup you drink at the lodge carries this legacy.</p>
            
            <blockquote>"Coffee tells you the story of the land. When you drink it here, at the foot of Meru, you taste the mountain itself." — Joseph, our resident coffee guide</blockquote>
            
            <p>The Meru Coffee Experience runs every morning at 9:00 AM and is complimentary for all lodge guests. Private sessions can be arranged for groups.</p>
        `,
        date: "October 12, 2026",
        dateISO: "2026-10-12",
        image: "/images/lodge/coffee-tour.png",
        category: "Experiences",
        author: "Meru Garden Lodge",
        readTime: "5 min read",
        tags: ["Coffee", "Culture", "Experience", "Meru"],
    },
    {
        title: "Why Tengeru is the Perfect Base for Safari",
        slug: "tengeru-safari-base",
        excerpt: "Skip the Arusha traffic and step straight into nature before your game drives. Tengeru offers the perfect balance of accessibility and tranquility.",
        content: `
            <p>Most travelers flying into Kilimanjaro International Airport are immediately shuttled into the centre of Arusha — into traffic, noise, and the bustle of a growing city. But just 15 minutes east of Arusha, nestled at the base of Mount Meru, lies Tengeru: a lush, quiet town that offers everything you need and nothing you don't.</p>
            
            <h2>Strategic Location</h2>
            <p>Tengeru sits at the junction of Tanzania's Northern Safari Circuit. From here, you're equidistant to Serengeti, Ngorongoro Crater, Tarangire, and Lake Manyara. Safari operators collect guests from the lodge each morning, meaning your adventure begins with a peaceful garden breakfast — not a 45-minute crawl through Arusha traffic.</p>
            
            <h2>The Altitude Advantage</h2>
            <p>At over 1,400 metres above sea level, Tengeru enjoys a naturally cooler climate than the surrounding lowlands. Nights are pleasant, mornings are crisp, and the air carries the scent of coffee, banana, and fresh earth. It's the ideal place to acclimatise after a long flight, especially if you're preparing for a Kilimanjaro trek.</p>
            
            <h2>The Local Market</h2>
            <p>Tengeru is home to one of northern Tanzania's largest open-air markets. Held twice a week, the market is a kaleidoscope of color: piles of ripe avocados, baskets of passion fruit, bundles of fresh greens, and the vibrant fabrics of Maasai and Meru traders. It's an authentic cultural experience just a 10-minute walk from the lodge.</p>
            
            <h2>Peace Before and After the Wild</h2>
            <p>Safari drives can be exhilarating but exhausting. Returning to a quiet garden lodge — rather than a noisy city hotel — makes all the difference. At Meru Garden Lodge, your post-safari evening features a dip in the pool, dinner under the stars, and the sound of crickets instead of car horns.</p>
            
            <blockquote>"After five days in the Serengeti, coming back to the garden felt like coming home. The quiet, the birds, the mountain in the background — it was the perfect ending." — Sarah & Tom, UK</blockquote>
            
            <p>We recommend arriving at least one night before your safari and staying one night after. This gives you time to settle, explore the area, and process the incredible experiences you've had.</p>
        `,
        date: "September 28, 2026",
        dateISO: "2026-09-28",
        image: "/images/lodge/hero-garden.png",
        category: "Travel Tips",
        author: "Meru Garden Lodge",
        readTime: "6 min read",
        tags: ["Safari", "Tengeru", "Travel", "Location"],
    },
    {
        title: "Traditional Dishes You Must Try at Meru Garden",
        slug: "traditional-meru-dishes",
        excerpt: "From loshoro to plantain stew, a culinary journey through local flavours that tell the story of Mount Meru's fertile slopes.",
        content: `
            <p>Food at Meru Garden Lodge isn't just sustenance — it's storytelling. Every dish served in our dining area draws from the traditions of the Meru people, adapted with care for modern palates but never stripped of its soul.</p>
            
            <h2>Loshoro — The Mountain's Comfort Food</h2>
            <p>Loshoro is a hearty, creamy dish made from bananas and beans, slow-cooked together until they meld into a rich, starchy stew. It's the quintessential Meru comfort food — the kind of dish that grandmothers make and granddaughters crave. At the lodge, we serve it alongside grilled meats and fresh garden salad.</p>
            
            <h2>Ndizi Nyama — Plantain & Meat Stew</h2>
            <p>This slow-cooked stew combines green plantains with tender beef or goat in a tomato-based sauce infused with local spices. The plantains absorb the rich flavours of the broth, creating a naturally sweet and savoury combination that's utterly addictive. It's best enjoyed with ugali (a firm maize porridge) or chapati.</p>
            
            <h2>Makande — Maize & Bean Medley</h2>
            <p>Simple, nutritious, and deeply satisfying, makande is a staple across northern Tanzania. Our kitchen prepares it with fresh maize from local farms, slow-simmered with red kidney beans, onions, and a touch of coconut cream. It's pure, honest food.</p>
            
            <h2>Fresh from the Garden</h2>
            <p>Many of our ingredients come from the lodge's own kitchen garden: tomatoes, herbs, leafy greens, and seasonal fruits. What we don't grow ourselves, we source from Tengeru's famous market — just a short walk away. This farm-to-table philosophy isn't a marketing slogan; it's simply how things are done here.</p>
            
            <h2>Breakfast at Meru Garden</h2>
            <p>Every stay includes a full Tanzanian breakfast: fresh tropical fruits (mango, papaya, passion fruit), just-baked chapati or mandazi (sweet fried bread), eggs prepared to your liking, and of course, locally grown Meru coffee or Tanzanian tea. It's the kind of breakfast that makes you look forward to waking up.</p>
            
            <blockquote>"The food was the surprise highlight of our stay. We came for the safari, but honestly, the loshoro and the garden breakfast were what we talked about most when we got home." — Marcus, Germany</blockquote>
            
            <p>Special dietary requirements are always accommodated. Please let us know at the time of booking, and our kitchen team will prepare something wonderful just for you.</p>
        `,
        date: "September 15, 2026",
        dateISO: "2026-09-15",
        image: "/images/lodge/culture-corner.png",
        category: "Food & Culture",
        author: "Meru Garden Lodge",
        readTime: "7 min read",
        tags: ["Food", "Culture", "Meru", "Traditional"],
    },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
    return blogPosts.find((p) => p.slug === slug);
}

export function getRelatedPosts(currentSlug: string): BlogPost[] {
    return blogPosts.filter((p) => p.slug !== currentSlug).slice(0, 2);
}

export function getAllCategories(): string[] {
    return [...new Set(blogPosts.map((p) => p.category))];
}
