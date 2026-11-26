import Iphone14ProductImg1 from "./assets/images/png/iPhone-14-product-img-1.png";
import Iphone14ProductImg2 from "./assets/images/png/iPhone-14-product-img-2.png";
import ElectronicCategoryImg from "./assets/images/jpg/electronic-category-img.jpg";
import {
  FaCheckCircle,
  FaRupeeSign,
  FaHeadset,
  FaShieldAlt,
} from "react-icons/fa";

export const categories = [
  {
    id: 1,
    name: "Electronics",
    icon: "pi pi-mobile",
    image: ElectronicCategoryImg,

    subcategories: [
      {
        id: 11,
        name: "Mobiles",
        slug: "mobiles",
      },
      {
        id: 12,
        name: "Laptops",
        slug: "laptops",
      },
    ],
  },

  {
    id: 2,
    name: "Fashion",
    icon: "pi pi-shopping-bag",

    subcategories: [
      {
        id: 21,
        name: "Men",
        slug: "men-fashion",
      },
      {
        id: 22,
        name: "Women",
        slug: "women-fashion",
      },
    ],
  },

  {
    id: 3,
    name: "Home & Living",
    icon: "pi pi-home",

    subcategories: [
      {
        id: 31,
        name: "Furniture",
        slug: "furniture",
      },
      {
        id: 32,
        name: "Decor",
        slug: "decor",
      },
    ],
  },
];

export const filters = {
  models: ["iPhone", "Samsung", "OnePlus", "Xiaomi", "Google"],

  priceRange: [
    "Under ₹20,000",
    "₹20,000 - ₹50,000",
    "₹50,000 - ₹80,000",
    "Above ₹80,000",
  ],

  storage: ["64GB", "128GB", "256GB", "512GB"],
};

export const products = [
  /* ================= MOBILES ================= */

  {
    id: 1,
    slug: "iphone-14",
    name: "iPhone 14",
    brand: "Apple",
    category: "mobiles",
    price: 69999,

    images: [Iphone14ProductImg1, Iphone14ProductImg2],

    features: [
      "6.1-inch Super Retina XDR display",
      "A15 Bionic chip",
      "Dual 12MP camera",
      "Face ID",
    ],

    specifications: {
      Display: "6.1-inch OLED",
      Camera: "12MP Dual",
      Processor: "A15 Bionic",
      Storage: "128GB / 256GB / 512GB",
      Battery: "3279 mAh",
    },

    description: [
      "Powerful A15 Bionic processor",
      "Premium aluminium body",
      "Excellent camera performance",
    ],
  },

  {
    id: 2,
    slug: "samsung-galaxy-s23",
    name: "Samsung Galaxy S23",
    brand: "Samsung",
    category: "mobiles",
    price: 74999,

    images: ["/products/mobiles/s23.png"],

    features: [
      "Dynamic AMOLED display",
      "Snapdragon 8 Gen 2",
      "Triple camera system",
    ],

    specifications: {
      Display: "6.1-inch AMOLED",
      Camera: "50MP + 12MP + 10MP",
      Processor: "Snapdragon 8 Gen 2",
      Storage: "128GB / 256GB",
      Battery: "3900 mAh",
    },

    description: [
      "Premium flagship smartphone",
      "High performance gaming",
      "Advanced photography",
    ],
  },

  {
    id: 3,
    slug: "google-pixel-7-pro",
    name: "Google Pixel 7 Pro",
    brand: "Google",
    category: "mobiles",
    price: 79999,

    images: ["/products/mobiles/pixel7.png"],

    features: ["Google Tensor chip", "120Hz OLED display", "Pro camera system"],

    specifications: {
      Display: "6.7-inch OLED",
      Camera: "50MP + 12MP + 48MP",
      Processor: "Tensor G2",
      Storage: "128GB / 256GB",
      Battery: "5000 mAh",
    },

    description: [
      "Best Android camera",
      "AI powered features",
      "Smooth Android experience",
    ],
  },

  {
    id: 4,
    slug: "oneplus-nord-ce-3-lite",
    name: "OnePlus Nord CE 3 Lite",
    brand: "OnePlus",
    category: "mobiles",
    price: 19999,

    images: ["/products/mobiles/nordce3.png"],

    features: ["108MP main camera", "120Hz display", "Fast charging"],

    specifications: {
      Display: "6.72-inch LCD",
      Camera: "108MP",
      Processor: "Snapdragon 695",
      Storage: "128GB",
      Battery: "5000 mAh",
    },

    description: ["Affordable performance phone", "Clean OxygenOS UI"],
  },

  {
    id: 5,
    slug: "xiaomi-13-pro",
    name: "Xiaomi 13 Pro",
    brand: "Xiaomi",
    category: "mobiles",
    price: 89999,

    images: ["/products/mobiles/xiaomi13.png"],

    features: ["Leica camera", "Snapdragon 8 Gen 2", "120W fast charging"],

    specifications: {
      Display: "6.73-inch AMOLED",
      Camera: "50MP Leica",
      Processor: "Snapdragon 8 Gen 2",
      Storage: "256GB",
      Battery: "4820 mAh",
    },

    description: ["Professional photography phone", "Extremely fast charging"],
  },

  /* ================= LAPTOPS ================= */

  {
    id: 6,
    slug: "macbook-air-m2",
    name: "MacBook Air M2",
    brand: "Apple",
    category: "laptops",
    price: 119999,

    images: ["/products/laptops/macbookair.png"],

    features: ["Apple M2 chip", "Retina display", "18-hour battery"],

    specifications: {
      Display: "13.6-inch Retina",
      Processor: "Apple M2",
      RAM: "8GB / 16GB",
      Storage: "256GB SSD",
    },

    description: ["Ultra lightweight laptop", "Perfect for developers"],
  },

  {
    id: 7,
    slug: "dell-xps-13",
    name: "Dell XPS 13",
    brand: "Dell",
    category: "laptops",
    price: 99999,

    images: ["/products/laptops/xps13.png"],

    features: ["InfinityEdge display", "Intel Core i7", "Premium design"],

    specifications: {
      Display: "13.4-inch FHD",
      Processor: "Intel i7",
      RAM: "16GB",
      Storage: "512GB SSD",
    },

    description: ["Premium Windows ultrabook"],
  },

  /* ================= MEN FASHION ================= */

  {
    id: 8,
    slug: "nike-running-shoes",
    name: "Nike Running Shoes",
    brand: "Nike",
    category: "men-fashion",
    price: 4999,

    images: ["/products/fashion/nike-shoes.png"],

    features: ["Breathable fabric", "Lightweight", "Comfort sole"],

    specifications: {
      Material: "Mesh",
      Color: "Black / White",
      Weight: "300g",
    },

    description: ["Perfect running shoes"],
  },

  {
    id: 9,
    slug: "levis-jeans",
    name: "Levis Slim Fit Jeans",
    brand: "Levis",
    category: "men-fashion",
    price: 2999,

    images: ["/products/fashion/levis-jeans.png"],

    features: ["Stretch denim", "Slim fit", "Durable"],

    specifications: {
      Material: "Denim",
      Fit: "Slim",
      Color: "Blue",
    },

    description: ["Comfortable everyday jeans"],
  },

  /* ================= WOMEN FASHION ================= */

  {
    id: 10,
    slug: "zara-dress",
    name: "Zara Summer Dress",
    brand: "Zara",
    category: "women-fashion",
    price: 3999,

    images: ["/products/fashion/zara-dress.png"],

    features: ["Soft cotton", "Elegant design"],

    specifications: {
      Material: "Cotton",
      Fit: "Regular",
      Color: "Red",
    },

    description: ["Perfect summer outfit"],
  },

  /* ================= FURNITURE ================= */

  {
    id: 11,
    slug: "wooden-sofa",
    name: "Wooden Sofa Set",
    brand: "Urban Ladder",
    category: "furniture",
    price: 25999,

    images: ["/products/furniture/sofa.png"],

    features: ["Solid wood", "Premium fabric"],

    specifications: {
      Material: "Sheesham wood",
      Seats: "3",
      Color: "Brown",
    },

    description: ["Elegant living room sofa"],
  },

  /* ================= DECOR ================= */

  {
    id: 12,
    slug: "wall-art-frame",
    name: "Modern Wall Art Frame",
    brand: "Home Centre",
    category: "decor",
    price: 1499,

    images: ["/products/decor/wallart.png"],

    features: ["Modern design", "Premium frame"],

    specifications: {
      Size: "24x36",
      Material: "Wood",
    },

    description: ["Beautiful wall decoration"],
  },
];

export const heroSlides = [
  {
    id: 1,
    title: "Best Deals on Latest Electronics",
    text: "Explore our top offers today!",
    image: Iphone14ProductImg1,
    buttonText: "Shop Electronics",
    link: "/categories",
  },
  {
    id: 2,
    title: "Trendy Fashion Collection",
    text: "Upgrade your wardrobe today!",
    image: Iphone14ProductImg2,
    buttonText: "Shop Fashion",
    link: "/categories",
  },
  {
    id: 3,
    title: "Home & Living Essentials",
    text: "Make your home beautiful!",
    image: "/products/furniture/sofa.png",
    buttonText: "Shop Home",
    link: "/categories",
  },
];
/* ================= ABOUT US ================= */

export const whyChooseUs = [
  {
    id: 1,
    title: "Quality Products",
    description:
      "All our products are carefully selected to ensure high quality and reliability.",
    icon: FaCheckCircle,
  },
  {
    id: 2,
    title: "Affordable Prices",
    description:
      "Competitive pricing to give you the best value for your money.",
    icon: FaRupeeSign,
  },
  {
    id: 3,
    title: "Customer Support",
    description: "Friendly and responsive support team ready to assist you.",
    icon: FaHeadset,
  },
  {
    id: 4,
    title: "Secure Shopping",
    description:
      "Our website is secure and your personal informations is protected.",
    icon: FaShieldAlt,
  },
];
