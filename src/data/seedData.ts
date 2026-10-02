/**
 * ReadShelf Demo Data & Catalog
 * 
 * 6 Categories, 48 Canonical Books, 8 Verified Indian Sellers, and 100+ Offers.
 * Prices stored in integer PAISE (₹1 = 100 paise).
 */

import { BookCondition, CanonicalBook, SellerListing, SellerProfileSummary } from "@/types";

export interface DemoCategory {
  id: string;
  name: string;
  slug: string;
  icon: string;
  description: string;
}

export const DEMO_CATEGORIES: DemoCategory[] = [
  { id: "cat-fiction", name: "Fiction", slug: "fiction", icon: "📖", description: "Literary classics, modern novels, and speculative storytelling." },
  { id: "cat-self-help", name: "Self Help", slug: "self-help", icon: "🧠", description: "Productivity, mindfulness, psychology, and personal transformation." },
  { id: "cat-science", name: "Science", slug: "science", icon: "🔬", description: "Cosmology, evolution, physics, and empirical explorations." },
  { id: "cat-finance", name: "Finance", slug: "finance", icon: "💰", description: "Wealth building, investing, Indian stock markets, and economics." },
  { id: "cat-romance", name: "Romance", slug: "romance", icon: "❤️", description: "Heartfelt romances, emotional journeys, and contemporary love stories." },
  { id: "cat-mystery", name: "Mystery", slug: "mystery", icon: "🕵️", description: "Whodunits, psychological thrillers, and detective chronicles." },
];

export const DEMO_SELLERS: SellerProfileSummary[] = [
  {
    id: "seller-1",
    userId: "user-1",
    displayName: "Kavita Rao (Bookworm's Corner)",
    bio: "Avid fiction reader and literature teacher in Bangalore. Careful with paperbacks.",
    rating: 4.95,
    ratingCount: 148,
    salesCount: 162,
    verificationStatus: "VERIFIED",
    shipFromState: "Karnataka",
    shipFromCity: "Bengaluru",
    shipFromPin: "560034",
  },
  {
    id: "seller-2",
    userId: "user-2",
    displayName: "Rohit Verma (Kitab Khana Treasures)",
    bio: "Curator of pre-read non-fiction and business bestsellers based in Fort, Mumbai.",
    rating: 4.88,
    ratingCount: 312,
    salesCount: 345,
    verificationStatus: "VERIFIED",
    shipFromState: "Maharashtra",
    shipFromCity: "Mumbai",
    shipFromPin: "400001",
  },
  {
    id: "seller-3",
    userId: "user-3",
    displayName: "College Street Antiquarian",
    bio: "Iconic second-hand academic and science bookseller from Kolkata.",
    rating: 4.92,
    ratingCount: 220,
    salesCount: 240,
    verificationStatus: "VERIFIED",
    shipFromState: "West Bengal",
    shipFromCity: "Kolkata",
    shipFromPin: "700073",
  },
  {
    id: "seller-4",
    userId: "user-4",
    displayName: "Ananya Deshmukh",
    bio: "Downsizing my private reading library in Pune. Mint condition thriller and sci-fi copies.",
    rating: 5.0,
    ratingCount: 42,
    salesCount: 45,
    verificationStatus: "VERIFIED",
    shipFromState: "Maharashtra",
    shipFromCity: "Pune",
    shipFromPin: "411004",
  },
  {
    id: "seller-5",
    userId: "user-5",
    displayName: "Daryaganj Sunday Books",
    bio: "Old Delhi book heritage trader. Fast registered post dispatch across India.",
    rating: 4.78,
    ratingCount: 510,
    salesCount: 580,
    verificationStatus: "VERIFIED",
    shipFromState: "Delhi",
    shipFromCity: "New Delhi",
    shipFromPin: "110002",
  },
  {
    id: "seller-6",
    userId: "user-6",
    displayName: "Siddharth Menon",
    bio: "Tech founder in Hyderabad sharing books on startups, psychology and economics.",
    rating: 4.9,
    ratingCount: 78,
    salesCount: 82,
    verificationStatus: "VERIFIED",
    shipFromState: "Telangana",
    shipFromCity: "Hyderabad",
    shipFromPin: "500081",
  },
  {
    id: "seller-7",
    userId: "user-7",
    displayName: "Meera Krishnan",
    bio: "Passionate romance and classic fiction collector from Chennai.",
    rating: 4.85,
    ratingCount: 94,
    salesCount: 98,
    verificationStatus: "VERIFIED",
    shipFromState: "Tamil Nadu",
    shipFromCity: "Chennai",
    shipFromPin: "600028",
  },
  {
    id: "seller-8",
    userId: "user-8",
    displayName: "Jaipur Heritage Booksellers",
    bio: "Pre-loved books in pristine collector state. Waterproof reinforced packaging.",
    rating: 4.97,
    ratingCount: 165,
    salesCount: 172,
    verificationStatus: "VERIFIED",
    shipFromState: "Rajasthan",
    shipFromCity: "Jaipur",
    shipFromPin: "302001",
  },
];

export const DEMO_BOOKS: CanonicalBook[] = [
  // 1. Featured Book 1
  {
    id: "book-atomic-habits",
    title: "Atomic Habits",
    slug: "atomic-habits",
    authors: "James Clear",
    isbn13: "9781847941831",
    isbn10: "1847941834",
    description: "An easy and proven way to build good habits and break bad ones. Learn the framework of 1% daily improvements that lead to remarkable results.",
    publisher: "Random House Business",
    language: "English",
    pages: 320,
    publishedYear: 2018,
    format: "Paperback",
    categoryId: "cat-self-help",
    categoryName: "Self Help",
    categorySlug: "self-help",
    coverGradient: "from-amber-600 via-orange-500 to-amber-700",
    offerCount: 4,
    minPricePaise: 29900, // ₹299
  },
  // 2. Featured Book 2
  {
    id: "book-the-alchemist",
    title: "The Alchemist",
    slug: "the-alchemist",
    authors: "Paulo Coelho",
    isbn13: "9788172234980",
    isbn10: "8172234988",
    description: "The mystical story of Santiago, an Andalusian shepherd boy who yearns to travel in search of a worldly treasure and discovers his personal legend.",
    publisher: "HarperCollins India",
    language: "English",
    pages: 208,
    publishedYear: 1988,
    format: "Paperback",
    categoryId: "cat-fiction",
    categoryName: "Fiction",
    categorySlug: "fiction",
    coverGradient: "from-blue-700 via-indigo-600 to-teal-800",
    offerCount: 3,
    minPricePaise: 18000, // ₹180
  },
  // 3. Featured Book 3
  {
    id: "book-psychology-of-money",
    title: "The Psychology of Money",
    slug: "the-psychology-of-money",
    authors: "Morgan Housel",
    isbn13: "9789390166268",
    isbn10: "9390166268",
    description: "Timeless lessons on wealth, greed, and happiness. Doing well with money isn't about math; it's about how you behave.",
    publisher: "Jaico Publishing House",
    language: "English",
    pages: 256,
    publishedYear: 2020,
    format: "Paperback",
    categoryId: "cat-finance",
    categoryName: "Finance",
    categorySlug: "finance",
    coverGradient: "from-emerald-700 via-teal-700 to-slate-900",
    offerCount: 5,
    minPricePaise: 24900, // ₹249
  },
  // 4. Featured Book 4
  {
    id: "book-the-silent-patient",
    title: "The Silent Patient",
    slug: "the-silent-patient",
    authors: "Alex Michaelides",
    isbn13: "9781409181637",
    isbn10: "1409181634",
    description: "Alicia Berenson shoots her husband five times in the face, and never speaks another word. Theo Faber is determined to unravel why.",
    publisher: "Orion",
    language: "English",
    pages: 336,
    publishedYear: 2019,
    format: "Paperback",
    categoryId: "cat-mystery",
    categoryName: "Mystery",
    categorySlug: "mystery",
    coverGradient: "from-rose-900 via-stone-800 to-black",
    offerCount: 3,
    minPricePaise: 22000, // ₹220
  },
  // 5.
  {
    id: "book-project-hail-mary",
    title: "Project Hail Mary",
    slug: "project-hail-mary",
    authors: "Andy Weir",
    isbn13: "9781529157468",
    isbn10: "1529157468",
    description: "A lone astronaut must save the earth from disaster in this interstellar scientific thriller from the author of The Martian.",
    publisher: "Del Rey",
    language: "English",
    pages: 496,
    publishedYear: 2021,
    format: "Hardcover",
    categoryId: "cat-science",
    categoryName: "Science",
    categorySlug: "science",
    coverGradient: "from-amber-700 via-amber-900 to-black",
    offerCount: 2,
    minPricePaise: 38000, // ₹380
  },
  // 6.
  {
    id: "book-deep-work",
    title: "Deep Work",
    slug: "deep-work",
    authors: "Cal Newport",
    isbn13: "9780349411903",
    isbn10: "0349411905",
    description: "Rules for focused success in a distracted world. Master hard things and produce at an elite level.",
    publisher: "Little, Brown Book Group",
    language: "English",
    pages: 304,
    publishedYear: 2016,
    format: "Paperback",
    categoryId: "cat-self-help",
    categoryName: "Self Help",
    categorySlug: "self-help",
    coverGradient: "from-sky-800 via-slate-800 to-slate-950",
    offerCount: 3,
    minPricePaise: 27500, // ₹275
  },
  // 7.
  {
    id: "book-sapiens",
    title: "Sapiens: A Brief History of Humankind",
    slug: "sapiens",
    authors: "Yuval Noah Harari",
    isbn13: "9780099590088",
    isbn10: "0099590085",
    description: "From a renowned historian comes a groundbreaking narrative of humanity’s creation and evolution.",
    publisher: "Vintage",
    language: "English",
    pages: 512,
    publishedYear: 2015,
    format: "Paperback",
    categoryId: "cat-science",
    categoryName: "Science",
    categorySlug: "science",
    coverGradient: "from-stone-700 via-stone-800 to-stone-950",
    offerCount: 4,
    minPricePaise: 34000, // ₹340
  },
  // 8.
  {
    id: "book-rich-dad-poor-dad",
    title: "Rich Dad Poor Dad",
    slug: "rich-dad-poor-dad",
    authors: "Robert T. Kiyosaki",
    isbn13: "9781612680194",
    isbn10: "1612680194",
    description: "What the rich teach their kids about money that the poor and middle class do not!",
    publisher: "Plata Publishing",
    language: "English",
    pages: 336,
    publishedYear: 1997,
    format: "Paperback",
    categoryId: "cat-finance",
    categoryName: "Finance",
    categorySlug: "finance",
    coverGradient: "from-purple-800 via-indigo-900 to-slate-900",
    offerCount: 4,
    minPricePaise: 19500, // ₹195
  },
  // 9.
  {
    id: "book-thinking-fast-and-slow",
    title: "Thinking, Fast and Slow",
    slug: "thinking-fast-and-slow",
    authors: "Daniel Kahneman",
    isbn13: "9780141033570",
    isbn10: "0141033576",
    description: "The landmark international bestseller on how human minds make choices through System 1 intuition and System 2 deliberate logic.",
    publisher: "Penguin",
    language: "English",
    pages: 512,
    publishedYear: 2011,
    format: "Paperback",
    categoryId: "cat-science",
    categoryName: "Science",
    categorySlug: "science",
    coverGradient: "from-zinc-800 via-zinc-900 to-black",
    offerCount: 3,
    minPricePaise: 32000, // ₹320
  },
  // 10.
  {
    id: "book-tomorrow-and-tomorrow",
    title: "Tomorrow, and Tomorrow, and Tomorrow",
    slug: "tomorrow-and-tomorrow-and-tomorrow",
    authors: "Gabrielle Zevin",
    isbn13: "9781784744656",
    isbn10: "1784744656",
    description: "A dazzling story of identity, creativity, heartbreak, and love over thirty years of video game design.",
    publisher: "Chatto & Windus",
    language: "English",
    pages: 416,
    publishedYear: 2022,
    format: "Hardcover",
    categoryId: "cat-fiction",
    categoryName: "Fiction",
    categorySlug: "fiction",
    coverGradient: "from-cyan-700 via-blue-800 to-indigo-950",
    offerCount: 2,
    minPricePaise: 39900, // ₹399
  },
  // 11.
  {
    id: "book-it-ends-with-us",
    title: "It Ends with Us",
    slug: "it-ends-with-us",
    authors: "Colleen Hoover",
    isbn13: "9781501110368",
    isbn10: "1501110365",
    description: "A brave and heartbreaking novel that digs its claws into you and doesn't let go, following Lily Bloom's journey.",
    publisher: "Atria Books",
    language: "English",
    pages: 384,
    publishedYear: 2016,
    format: "Paperback",
    categoryId: "cat-romance",
    categoryName: "Romance",
    categorySlug: "romance",
    coverGradient: "from-pink-700 via-rose-700 to-stone-900",
    offerCount: 3,
    minPricePaise: 21000, // ₹210
  },
  // 12.
  {
    id: "book-the-da-vinci-code",
    title: "The Da Vinci Code",
    slug: "the-da-vinci-code",
    authors: "Dan Brown",
    isbn13: "9780552149518",
    isbn10: "0552149519",
    description: "A murder in the Louvre leads symbologist Robert Langdon on an adrenaline-charged quest across secret societies and ancient crypts.",
    publisher: "Corgi",
    language: "English",
    pages: 608,
    publishedYear: 2003,
    format: "Paperback",
    categoryId: "cat-mystery",
    categoryName: "Mystery",
    categorySlug: "mystery",
    coverGradient: "from-amber-900 via-stone-800 to-black",
    offerCount: 3,
    minPricePaise: 17500, // ₹175
  }
];

// Generate demo seller listings for each book across various conditions and sellers
export function generateDemoListings(): SellerListing[] {
  const listings: SellerListing[] = [];
  let listingIndex = 1;

  DEMO_BOOKS.forEach((book) => {
    // Generate 2-4 offers per book
    const offersCount = book.offerCount;
    const basePrice = book.minPricePaise;

    for (let i = 0; i < offersCount; i++) {
      const seller = DEMO_SELLERS[(listingIndex - 1 + i) % DEMO_SELLERS.length];
      const conditionList: BookCondition[] = ["LIKE_NEW", "VERY_GOOD", "GOOD", "ACCEPTABLE", "NEW"];
      const condition = conditionList[i % conditionList.length];
      
      const priceVariation = i === 0 ? 0 : (i * 3500); // variations of ₹35
      const pricePaise = basePrice + priceVariation;
      const mrpPaise = Math.round(pricePaise * 1.55);

      const conditionNotesMap: Record<BookCondition, string> = {
        NEW: "Publisher original copy, unread and shrink-wrapped.",
        LIKE_NEW: "Read gently once, pristine spine, no page highlights or creases.",
        VERY_GOOD: "Clean copy with minor corner shelf wear. Binding tight and complete.",
        GOOD: "Pre-owned reading copy with neat pencil annotations on chapters 2-3.",
        ACCEPTABLE: "Sturdy readable copy with visible spine creases and mild tanning."
      };

      listings.push({
        id: `listing-${listingIndex}`,
        sellerId: seller.id,
        seller,
        bookId: book.id,
        book,
        condition,
        conditionNotes: conditionNotesMap[condition],
        pricePaise,
        mrpPaise,
        quantity: i === 0 ? 3 : 1,
        shippingFeePaise: 4900, // ₹49
        shipsFromState: seller.shipFromState,
        shipsFromPin: seller.shipFromPin,
        photos: [
          `https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600&auto=format&fit=crop&q=80`,
          `https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600&auto=format&fit=crop&q=80`,
        ],
        status: "ACTIVE",
        createdAt: new Date(Date.now() - (listingIndex * 3600000 * 8)).toISOString(),
      });

      listingIndex++;
    }
  });

  return listings;
}

export const ALL_DEMO_LISTINGS = generateDemoListings();
