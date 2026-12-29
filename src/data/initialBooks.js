/**
 * ReadShelf Initial Book Catalog
 *
 * Pricing:
 *   - retailPrice: Current retail selling price of the edition at a legitimate Indian retailer (actual book price).
 *   - price: The actual price of the book on ReadShelf (matches retailPrice for checkout, cart, and catalog).
 *   - mrp: Original printed MRP on the Indian edition of the book.
 *   - priceVerified: true if verified against ISBN/publisher.
 */

export const INITIAL_BOOKS = [
  {
    id: "book-1",
    title: "Atomic Habits",
    author: "James Clear",
    genre: "Self-Help",
    mrp: 499,
    retailPrice: 399,
    price: 399,
    originalPrice: 499,
    priceVerified: true,
    publisher: "Penguin India",
    edition: "Indian Paperback Edition",
    rating: 4.9,
    reviewsCount: 1420,
    condition: "Like New",
    conditionNote: "Read once, pristine pages, intact spine, zero markings.",
    format: "Paperback",
    pages: 320,
    isbn: "978-0735211292",
    publishedYear: 2018,
    language: "English",
    featured: true,
    coverImage: "https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg",
    seller: {
      name: "Marcus Vance",
      initials: "MV",
      verified: true,
      rating: 4.95,
      sales: 42,
      location: "Mumbai, MH"
    },
    cover: {
      bgColor: "bg-[#78350f]",
      accent: "#fde68a"
    },
    description: "No matter your goals, Atomic Habits offers a proven framework for improving every day. James Clear reveals practical strategies that teach you exactly how to form good habits, break bad ones, and master the tiny behaviors that lead to remarkable results."
  },
  {
    id: "book-2",
    title: "The Alchemist",
    author: "Paulo Coelho",
    genre: "Fiction",
    mrp: 250,
    retailPrice: 199,
    price: 199,
    originalPrice: 250,
    priceVerified: true,
    publisher: "HarperCollins India",
    edition: "Indian Paperback Edition",
    rating: 4.8,
    reviewsCount: 2310,
    condition: "Very Good",
    conditionNote: "Slight cover edge wear, crisp unmarked internal pages.",
    format: "Paperback",
    pages: 208,
    isbn: "978-0062315007",
    publishedYear: 1988,
    language: "English",
    featured: true,
    coverImage: "https://covers.openlibrary.org/b/isbn/9780062315007-L.jpg",
    seller: {
      name: "Elena Rostova",
      initials: "ER",
      verified: true,
      rating: 4.9,
      sales: 18,
      location: "Bangalore, KA"
    },
    cover: {
      bgColor: "bg-[#1e3a5f]",
      accent: "#99f6e4"
    },
    description: "Paulo Coelho's masterpiece tells the mystical story of Santiago, an Andalusian shepherd boy who yearns to travel in search of a worldly treasure. His quest leads him to riches far different and far more satisfying than he ever imagined."
  },
  {
    id: "book-3",
    title: "The Psychology of Money",
    author: "Morgan Housel",
    genre: "Finance",
    mrp: 399,
    retailPrice: 325,
    price: 325,
    originalPrice: 399,
    priceVerified: true,
    publisher: "Jaico Publishing",
    edition: "Indian Paperback Edition",
    rating: 4.7,
    reviewsCount: 980,
    condition: "Like New",
    conditionNote: "Flawless condition, non-smoking household, dust jacket included.",
    format: "Paperback",
    pages: 256,
    isbn: "978-0857197689",
    publishedYear: 2020,
    language: "English",
    featured: true,
    coverImage: "https://covers.openlibrary.org/b/isbn/9780857197689-L.jpg",
    seller: {
      name: "David Chen",
      initials: "DC",
      verified: true,
      rating: 4.88,
      sales: 65,
      location: "Delhi, DL"
    },
    cover: {
      bgColor: "bg-[#1c3f39]",
      accent: "#a7f3d0"
    },
    description: "Doing well with money is not necessarily about what you know. It is about how you behave. Personal finance and investing are typically taught as math-based fields, yet real-world financial decisions depend on psychology and emotional discipline."
  },
  {
    id: "book-4",
    title: "The Silent Patient",
    author: "Alex Michaelides",
    genre: "Thriller",
    mrp: 450,
    retailPrice: 350,
    price: 350,
    originalPrice: 450,
    priceVerified: true,
    publisher: "Hachette India",
    edition: "Indian Paperback Edition",
    rating: 4.6,
    reviewsCount: 1640,
    condition: "Good",
    conditionNote: "Minor corner bend on back cover, spine solid and binding tight.",
    format: "Paperback",
    pages: 336,
    isbn: "978-1250301696",
    publishedYear: 2019,
    language: "English",
    featured: true,
    coverImage: "https://covers.openlibrary.org/b/isbn/9781250301696-L.jpg",
    seller: {
      name: "Chloe Bennett",
      initials: "CB",
      verified: false,
      rating: 4.75,
      sales: 9,
      location: "Pune, MH"
    },
    cover: {
      bgColor: "bg-[#4a2e2b]",
      accent: "#fecdd3"
    },
    description: "Alicia Berenson's life was seemingly complete. A famous painter married to an in-demand fashion photographer, she lived in a grand house. Then one evening, Alicia shoots her husband five times in the face, and never speaks another word."
  },
  {
    id: "book-5",
    title: "Project Hail Mary",
    author: "Andy Weir",
    genre: "Science",
    mrp: 599,
    retailPrice: 475,
    price: 475,
    originalPrice: 599,
    priceVerified: true,
    publisher: "Del Rey / Penguin India",
    edition: "Indian Paperback Edition",
    rating: 4.9,
    reviewsCount: 3100,
    condition: "Brand New",
    conditionNote: "Brand new copy, unread, still has publisher seal.",
    format: "Paperback",
    pages: 496,
    isbn: "978-0593135204",
    publishedYear: 2021,
    language: "English",
    featured: true,
    coverImage: "https://covers.openlibrary.org/b/isbn/9780593135204-L.jpg",
    seller: {
      name: "Julian Rivera",
      initials: "JR",
      verified: true,
      rating: 5.0,
      sales: 34,
      location: "Hyderabad, TG"
    },
    cover: {
      bgColor: "bg-[#854d0e]",
      accent: "#fef08a"
    },
    description: "Ryland Grace is the sole survivor on a desperate, last-chance mission: if he fails, humanity and the earth itself are doomed. Except right now, he cannot remember his own name, let alone his assignment."
  },
  {
    id: "book-6",
    title: "Deep Work",
    author: "Cal Newport",
    genre: "Self-Help",
    mrp: 350,
    retailPrice: 299,
    price: 299,
    originalPrice: 350,
    priceVerified: true,
    publisher: "Piatkus / Hachette India",
    edition: "Indian Paperback Edition",
    rating: 4.7,
    reviewsCount: 890,
    condition: "Like New",
    conditionNote: "Clean copy, very light pencil notation on two lines in Chapter 1.",
    format: "Paperback",
    pages: 304,
    isbn: "978-1455586691",
    publishedYear: 2016,
    language: "English",
    featured: false,
    coverImage: "https://covers.openlibrary.org/b/isbn/9781455586691-L.jpg",
    seller: {
      name: "Samira Patel",
      initials: "SP",
      verified: true,
      rating: 4.92,
      sales: 51,
      location: "Chennai, TN"
    },
    cover: {
      bgColor: "bg-[#1f2937]",
      accent: "#bae6fd"
    },
    description: "Deep work is the ability to focus without distraction on a cognitively demanding task. It is a disciplined skill that allows you to master complicated information and produce better results in less time."
  },
  {
    id: "book-7",
    title: "Tomorrow, and Tomorrow, and Tomorrow",
    author: "Gabrielle Zevin",
    genre: "Fiction",
    mrp: 599,
    retailPrice: 475,
    price: 475,
    originalPrice: 599,
    priceVerified: true,
    publisher: "Chatto & Windus / Penguin India",
    edition: "Indian Paperback Edition",
    rating: 4.8,
    reviewsCount: 1780,
    condition: "Like New",
    conditionNote: "Read tenderly over a weekend. Immaculate edges and tight binding.",
    format: "Paperback",
    pages: 416,
    isbn: "978-0593321201",
    publishedYear: 2022,
    language: "English",
    featured: true,
    coverImage: "https://covers.openlibrary.org/b/isbn/9780593321201-L.jpg",
    seller: {
      name: "Liam O'Connor",
      initials: "LO",
      verified: true,
      rating: 4.98,
      sales: 27,
      location: "Kolkata, WB"
    },
    cover: {
      bgColor: "bg-[#1e293b]",
      accent: "#fed7aa"
    },
    description: "On a bitter-cold day in the December of his junior year at Harvard, Sam Masur exits a subway car and sees Sadie Green among the crowds. He calls her name, she turns, and a twenty-year collaboration begins."
  },
  {
    id: "book-8",
    title: "Thinking, Fast and Slow",
    author: "Daniel Kahneman",
    genre: "Science",
    mrp: 499,
    retailPrice: 399,
    price: 399,
    originalPrice: 499,
    priceVerified: true,
    publisher: "Penguin India",
    edition: "Indian Paperback Edition",
    rating: 4.6,
    reviewsCount: 1530,
    condition: "Good",
    conditionNote: "Light shelf wear on spine, all pages clear and fully legible.",
    format: "Paperback",
    pages: 512,
    isbn: "978-0374533557",
    publishedYear: 2011,
    language: "English",
    featured: false,
    coverImage: "https://covers.openlibrary.org/b/isbn/9780374533557-L.jpg",
    seller: {
      name: "Marcus Vance",
      initials: "MV",
      verified: true,
      rating: 4.95,
      sales: 42,
      location: "Mumbai, MH"
    },
    cover: {
      bgColor: "bg-[#334155]",
      accent: "#f5d0fe"
    },
    description: "Kahneman takes us on an essential tour of the human mind and explains the two systems that drive the way we think: System 1 is intuitive and emotional; System 2 is deliberative and logical."
  },
  {
    id: "book-9",
    title: "Rich Dad Poor Dad",
    author: "Robert T. Kiyosaki",
    genre: "Finance",
    mrp: 350,
    retailPrice: 299,
    price: 299,
    originalPrice: 350,
    priceVerified: true,
    publisher: "Manjul Publishing",
    edition: "Indian Paperback Edition",
    rating: 4.6,
    reviewsCount: 2890,
    condition: "Very Good",
    conditionNote: "Pre-owned classic in sturdy reading shape, unmarked text block.",
    format: "Paperback",
    pages: 336,
    isbn: "978-1612680194",
    publishedYear: 1997,
    language: "English",
    featured: false,
    coverImage: "https://covers.openlibrary.org/b/isbn/9781612680194-L.jpg",
    seller: {
      name: "David Chen",
      initials: "DC",
      verified: true,
      rating: 4.88,
      sales: 65,
      location: "Delhi, DL"
    },
    cover: {
      bgColor: "bg-[#292524]",
      accent: "#fef08a"
    },
    description: "Rich Dad Poor Dad challenges conventional assumptions regarding income and wealth, illustrating how financial literacy and asset ownership separate steady growth from working solely for a paycheck."
  }
];

export const CATEGORIES = [
  { id: "all", name: "All Volumes" },
  { id: "Self-Help", name: "Self-Help" },
  { id: "Fiction", name: "Fiction" },
  { id: "Finance", name: "Finance" },
  { id: "Thriller", name: "Thriller" },
  { id: "Science", name: "Science" },
  { id: "Romance", name: "Romance" },
  { id: "Mystery", name: "Mystery" }
];

export const CONDITIONS = [
  { id: "all", label: "All Conditions" },
  { id: "Brand New", label: "Brand New" },
  { id: "Like New", label: "Like New" },
  { id: "Very Good", label: "Very Good" },
  { id: "Good", label: "Good" }
];
