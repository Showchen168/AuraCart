export interface Product {
    id: string;
    title: string;
    description: string;
    price: number;
    category: "Apparel" | "Tech" | "Home";
    image_url: string;
    tags: string[];
}

export const getMockProducts = (locale: string): Product[] => [
    {
        id: "p1",
        title: locale === 'zh-TW' ? "輕盈沙灘洋裝" : "Airy Beach Dress",
        description: locale === 'zh-TW' ? "輕薄透氣，陽光假期的完美選擇。" : "Lightweight and breathable. Perfect for sunny getaways.",
        price: 49.99,
        category: "Apparel",
        image_url: "/images/products/p1.jpg",
        tags: ["vacation", "summer", "sustainable"],
    },
    {
        id: "p2",
        title: locale === 'zh-TW' ? "Pro 降噪無線耳機" : "Pro Noise-Cancelling Headphones",
        description: locale === 'zh-TW' ? "沉浸式音質，幫您隔絕外界喧囂。" : "Immersive sound. Tune out the world.",
        price: 299.99,
        category: "Tech",
        image_url: "/images/products/p2.jpg",
        tags: ["music", "focus", "wireless"],
    },
    {
        id: "p3",
        title: locale === 'zh-TW' ? "極簡陶瓷馬克杯" : "Minimalist Ceramic Mug",
        description: locale === 'zh-TW' ? "手工精製，適合搭配早晨的熱咖啡。" : "Handcrafted mug for your morning brews.",
        price: 24.50,
        category: "Home",
        image_url: "/images/products/p3.jpg",
        tags: ["coffee", "artisan", "ceramics"],
    },
    {
        id: "p4",
        title: locale === 'zh-TW' ? "人體工學辦公椅" : "Ergonomic Office Chair",
        description: locale === 'zh-TW' ? "遠距辦公良伴，提供極致背部支撐。" : "Support your back during long remote work sessions.",
        price: 450.00,
        category: "Home",
        image_url: "/images/products/p4.jpg",
        tags: ["remote work", "comfort", "office"],
    },
    {
        id: "p5",
        title: locale === 'zh-TW' ? "環保週末旅行背包" : "Eco-Friendly Weekend Backpack",
        description: locale === 'zh-TW' ? "海廢塑料回收製成，耐用且時尚。" : "Made from recycled ocean plastics. Durable and stylish.",
        price: 89.00,
        category: "Apparel",
        image_url: "/images/products/p5.jpg",
        tags: ["travel", "eco", "durable"],
    },
    {
        id: "p6",
        title: locale === 'zh-TW' ? "原木桌面收納組" : "Smart Desk Organizer",
        description: locale === 'zh-TW' ? "保持桌面整潔，內建無線充電盤。" : "Keep your workspace clutter-free with built-in charging.",
        price: 55.00,
        category: "Tech",
        image_url: "/images/products/p6.jpg",
        tags: ["workspace", "productivity", "tech"],
    },
    {
        id: "p7",
        title: locale === 'zh-TW' ? "亞麻混紡排釦襯衫" : "Linen Blend Button-Down",
        description: locale === 'zh-TW' ? "炎夏的清涼救星，休閒兼具都會感。" : "Stay cool in the summer heat. Casual yet sharp.",
        price: 65.00,
        category: "Apparel",
        image_url: "/images/products/p7.jpg",
        tags: ["casual", "linen", "summer"],
    },
    {
        id: "p8",
        title: locale === 'zh-TW' ? "香氛水氧機組合" : "Aromatherapy Diffuser",
        description: locale === 'zh-TW' ? "放鬆感官的秘密武器，內含3款精油。" : "Relax your senses. Includes 3 essential oils.",
        price: 35.99,
        category: "Home",
        image_url: "/images/products/p8.jpg",
        tags: ["relaxation", "scent", "home decor"],
    }
];
