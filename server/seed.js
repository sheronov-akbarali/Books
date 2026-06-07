import mongoose from "mongoose";
import dotenv   from "dotenv";
import Book     from "./models/Book.js";

dotenv.config();

// ─────────────────────────────────────────────────────────────────────────────
// 30 ta kitob — barcha rasmlar Open Library dan tekshirilgan real URL lar
// ─────────────────────────────────────────────────────────────────────────────
const books = [
  {
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    genre: "Classic",
    year: 1925, pages: 180, rating: 4.2, price: 12.99,
    available: true, stock: 15,
    cover: "https://covers.openlibrary.org/b/id/14314120-L.jpg",
    description: "Jay Gatsby embodies the American Dream in its most corrupt form. A tale of wealth, obsession, and the impossibility of recapturing the past in the Jazz Age Long Island.",
    isbn: "978-0-7432-7356-5", language: "English", publisher: "Scribner",
    tags: ["american dream", "jazz age", "classic", "wealth"],
  },
  {
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    genre: "Fiction",
    year: 1960, pages: 281, rating: 4.8, price: 14.99,
    available: true, stock: 20,
    cover: "https://covers.openlibrary.org/b/id/15162569-L.jpg",
    description: "Through the eyes of Scout Finch, this Pulitzer Prize-winning novel explores racial injustice and moral growth in 1930s Alabama, as her father Atticus defends a Black man falsely accused of a terrible crime.",
    isbn: "978-0-06-112008-4", language: "English", publisher: "J.B. Lippincott & Co.",
    tags: ["justice", "race", "childhood", "south", "pulitzer"],
  },
  {
    title: "1984",
    author: "George Orwell",
    genre: "Dystopian",
    year: 1949, pages: 328, rating: 4.7, price: 11.99,
    available: true, stock: 25,
    cover: "https://covers.openlibrary.org/b/id/12054527-L.jpg",
    description: "A masterpiece of political fiction — a chilling vision of a totalitarian society ruled by Big Brother. Winston Smith's rebellion against the Party remains one of literature's most powerful stories.",
    isbn: "978-0-451-52493-5", language: "English", publisher: "Secker & Warburg",
    tags: ["totalitarianism", "surveillance", "politics", "dystopia", "orwell"],
  },
  {
    title: "Pride and Prejudice",
    author: "Jane Austen",
    genre: "Romance",
    year: 1813, pages: 432, rating: 4.6, price: 9.99,
    available: true, stock: 18,
    cover: "https://covers.openlibrary.org/b/id/12645114-L.jpg",
    description: "Elizabeth Bennet and the proud Mr. Darcy navigate love, class, and family drama in Regency England. Austen's wit and insight into human nature make this one of the most beloved novels ever written.",
    isbn: "978-0-14-143951-8", language: "English", publisher: "T. Egerton",
    tags: ["romance", "regency", "society", "marriage", "austen"],
  },
  {
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    genre: "Fantasy",
    year: 1937, pages: 310, rating: 4.9, price: 16.99,
    available: true, stock: 30,
    cover: "https://covers.openlibrary.org/b/id/12003120-L.jpg",
    description: "Bilbo Baggins, a comfortable hobbit, is swept into a grand adventure by Gandalf the wizard and thirteen dwarves to reclaim the Lonely Mountain from the dragon Smaug. A timeless prelude to Middle-earth.",
    isbn: "978-0-618-00221-3", language: "English", publisher: "Allen & Unwin",
    tags: ["fantasy", "adventure", "dragons", "tolkien", "middle-earth"],
  },
  {
    title: "Harry Potter and the Sorcerer's Stone",
    author: "J.K. Rowling",
    genre: "Fantasy",
    year: 1997, pages: 309, rating: 4.9, price: 18.99,
    available: true, stock: 35,
    cover: "https://covers.openlibrary.org/b/id/15160019-L.jpg",
    description: "Harry Potter discovers on his 11th birthday that he is a wizard. His first year at Hogwarts School of Witchcraft and Wizardry brings friendship, magic, and a dangerous confrontation with the dark lord.",
    isbn: "978-0-590-35340-3", language: "English", publisher: "Bloomsbury",
    tags: ["magic", "hogwarts", "wizard", "children", "rowling"],
  },
  {
    title: "Dune",
    author: "Frank Herbert",
    genre: "Science Fiction",
    year: 1965, pages: 412, rating: 4.7, price: 17.99,
    available: true, stock: 22,
    cover: "https://covers.openlibrary.org/b/id/15110282-L.jpg",
    description: "On the desert planet Arrakis, young Paul Atreides becomes embroiled in a feudal interstellar empire's politics, religion, and ecology. The only source of the universe's most valuable spice lies beneath the sand.",
    isbn: "978-0-441-17271-9", language: "English", publisher: "Chilton Books",
    tags: ["space", "politics", "desert", "epic", "hugo award"],
  },
  {
    title: "The Alchemist",
    author: "Paulo Coelho",
    genre: "Adventure",
    year: 1988, pages: 197, rating: 4.3, price: 15.99,
    available: true, stock: 28,
    cover: "https://covers.openlibrary.org/b/id/15091614-L.jpg",
    description: "Santiago, a young Andalusian shepherd, dreams of finding treasure near the Egyptian pyramids. His journey teaches him that the universe conspires to help those who follow their Personal Legend.",
    isbn: "978-0-06-231500-7", language: "English", publisher: "HarperCollins",
    tags: ["philosophy", "journey", "destiny", "spiritual", "coelho"],
  },
  {
    title: "Brave New World",
    author: "Aldous Huxley",
    genre: "Dystopian",
    year: 1932, pages: 311, rating: 4.1, price: 13.99,
    available: true, stock: 14,
    cover: "https://covers.openlibrary.org/b/id/14352364-L.jpg",
    description: "In a World State run on consumerism and conditioning, Bernard Marx dares to question a society engineered for happiness — but at the cost of humanity, freedom, and truth.",
    isbn: "978-0-06-092987-7", language: "English", publisher: "Chatto & Windus",
    tags: ["dystopia", "future", "society", "control", "huxley"],
  },
  {
    title: "The Catcher in the Rye",
    author: "J.D. Salinger",
    genre: "Fiction",
    year: 1951, pages: 214, rating: 3.8, price: 10.99,
    available: false, stock: 0,
    cover: "https://covers.openlibrary.org/b/id/15172531-L.jpg",
    description: "Holden Caulfield, expelled from prep school, wanders New York City for three days. His sharp, cynical narration captures teenage alienation and the painful transition to adulthood.",
    isbn: "978-0-316-76948-0", language: "English", publisher: "Little, Brown",
    tags: ["teen", "identity", "new york", "coming of age", "salinger"],
  },
  {
    title: "The Little Prince",
    author: "Antoine de Saint-Exupéry",
    genre: "Children",
    year: 1943, pages: 96, rating: 4.8, price: 8.99,
    available: true, stock: 40,
    cover: "https://covers.openlibrary.org/b/id/7268667-L.jpg",
    description: "A pilot stranded in the Sahara meets a little prince from a tiny asteroid. Through their encounters, profound truths about love, loss, loneliness, and what matters most in life are gently revealed.",
    isbn: "978-0-15-601219-5", language: "English", publisher: "Reynal & Hitchcock",
    tags: ["children", "philosophy", "love", "fable", "classic"],
  },
  {
    title: "The Da Vinci Code",
    author: "Dan Brown",
    genre: "Thriller",
    year: 2003, pages: 689, rating: 3.7, price: 14.49,
    available: false, stock: 0,
    cover: "https://covers.openlibrary.org/b/id/6301424-L.jpg",
    description: "Harvard symbologist Robert Langdon is called to the Louvre after a murder, uncovering a trail of clues in Da Vinci's paintings that leads to a secret that could shake the foundations of Christianity.",
    isbn: "978-0-307-47427-8", language: "English", publisher: "Doubleday",
    tags: ["mystery", "conspiracy", "religion", "europe", "dan brown"],
  },
  {
    title: "The Lord of the Rings",
    author: "J.R.R. Tolkien",
    genre: "Fantasy",
    year: 1954, pages: 1178, rating: 4.9, price: 29.99,
    available: true, stock: 12,
    cover: "https://covers.openlibrary.org/b/id/6308837-L.jpg",
    description: "The One Ring must be destroyed to save Middle-earth from the Dark Lord Sauron. Frodo Baggins and the Fellowship of the Ring embark on an epic journey across a richly imagined world of magic and peril.",
    isbn: "978-0-618-57494-1", language: "English", publisher: "Allen & Unwin",
    tags: ["fantasy", "epic", "adventure", "tolkien", "ring"],
  },
  {
    title: "Crime and Punishment",
    author: "Fyodor Dostoevsky",
    genre: "Classic",
    year: 1866, pages: 671, rating: 4.5, price: 13.49,
    available: true, stock: 16,
    cover: "https://covers.openlibrary.org/b/id/14935910-L.jpg",
    description: "Raskolnikov, a destitute student in St. Petersburg, murders a pawnbroker believing himself above moral law. The novel's psychological depth as he wrestles with guilt remains unmatched in world literature.",
    isbn: "978-0-14-044913-6", language: "English", publisher: "The Russian Messenger",
    tags: ["psychology", "guilt", "russia", "crime", "dostoevsky"],
  },
  {
    title: "The Hunger Games",
    author: "Suzanne Collins",
    genre: "Dystopian",
    year: 2008, pages: 374, rating: 4.4, price: 13.99,
    available: true, stock: 20,
    cover: "https://covers.openlibrary.org/b/id/15168460-L.jpg",
    description: "In a dystopian Panem, sixteen-year-old Katniss Everdeen volunteers for the televised death match — the Hunger Games — in place of her sister, becoming an unlikely symbol of rebellion.",
    isbn: "978-0-439-02352-8", language: "English", publisher: "Scholastic",
    tags: ["dystopia", "survival", "teen", "action", "collins"],
  },
  {
    title: "Sapiens: A Brief History of Humankind",
    author: "Yuval Noah Harari",
    genre: "Non-Fiction",
    year: 2011, pages: 443, rating: 4.5, price: 19.99,
    available: true, stock: 25,
    cover: "https://covers.openlibrary.org/b/id/14369194-L.jpg",
    description: "From the Stone Age to Silicon Valley, Harari traces humanity's extraordinary journey. He challenges us to rethink everything we know about being human — our biology, culture, and impact on the world.",
    isbn: "978-0-06-231609-7", language: "English", publisher: "Harper",
    tags: ["history", "science", "humanity", "evolution", "harari"],
  },
  {
    title: "Atomic Habits",
    author: "James Clear",
    genre: "Self-Help",
    year: 2018, pages: 320, rating: 4.7, price: 21.99,
    available: true, stock: 30,
    cover: "https://covers.openlibrary.org/b/id/14925426-L.jpg",
    description: "Tiny changes, remarkable results. James Clear reveals how 1% improvements compound over time to create extraordinary outcomes — a practical, science-backed framework for building good habits and breaking bad ones.",
    isbn: "978-0-7352-1129-2", language: "English", publisher: "Avery",
    tags: ["habits", "productivity", "self-improvement", "psychology", "bestseller"],
  },
  {
    title: "The Psychology of Money",
    author: "Morgan Housel",
    genre: "Non-Fiction",
    year: 2020, pages: 256, rating: 4.6, price: 18.99,
    available: true, stock: 22,
    cover: "https://covers.openlibrary.org/b/id/13264057-L.jpg",
    description: "Through 19 short stories, Housel explores the strange ways people think about money. The book argues that financial success depends less on intelligence and more on behavior, patience, and managing emotions.",
    isbn: "978-0-857-19776-9", language: "English", publisher: "Harriman House",
    tags: ["finance", "money", "psychology", "investing", "wealth"],
  },
  {
    title: "The Midnight Library",
    author: "Matt Haig",
    genre: "Fiction",
    year: 2020, pages: 304, rating: 4.2, price: 16.49,
    available: true, stock: 18,
    cover: "https://covers.openlibrary.org/b/id/15164860-L.jpg",
    description: "Between life and death there is a library — infinite shelves of books, each representing a life Nora Seed could have lived. A moving story about regret, possibility, and the beauty of the life we have.",
    isbn: "978-0-525-55947-4", language: "English", publisher: "Viking",
    tags: ["magical realism", "regret", "life", "choices", "matt haig"],
  },
  {
    title: "The Subtle Art of Not Giving a F*ck",
    author: "Mark Manson",
    genre: "Self-Help",
    year: 2016, pages: 224, rating: 4.1, price: 16.99,
    available: true, stock: 28,
    cover: "https://covers.openlibrary.org/b/id/8231990-L.jpg",
    description: "A refreshing counterintuitive guide: stop trying to be positive all the time. Embrace your limitations, choose your struggles wisely, and live a life aligned with your genuine values — not society's expectations.",
    isbn: "978-0-06-245771-7", language: "English", publisher: "HarperOne",
    tags: ["philosophy", "self-help", "mindset", "happiness", "manson"],
  },
  {
    title: "Gone with the Wind",
    author: "Margaret Mitchell",
    genre: "Historical",
    year: 1936, pages: 1037, rating: 4.3, price: 22.99,
    available: true, stock: 10,
    cover: "https://covers.openlibrary.org/b/id/8406784-L.jpg",
    description: "Scarlett O'Hara's fierce determination to survive the American Civil War and rebuild her beloved Tara plantation drives this sweeping Pulitzer Prize-winning epic of love, loss, and the Old South.",
    isbn: "978-0-446-31022-4", language: "English", publisher: "Macmillan",
    tags: ["civil war", "south", "romance", "historical", "pulitzer"],
  },
  {
    title: "The Girl with the Dragon Tattoo",
    author: "Stieg Larsson",
    genre: "Thriller",
    year: 2005, pages: 672, rating: 4.2, price: 15.49,
    available: true, stock: 14,
    cover: "https://covers.openlibrary.org/b/id/9274740-L.jpg",
    description: "Journalist Mikael Blomkvist teams with hacker Lisbeth Salander to investigate a forty-year-old disappearance tied to Sweden's most powerful family. A dark, meticulous Scandinavian crime thriller.",
    isbn: "978-0-307-45454-7", language: "English", publisher: "Norstedts Förlag",
    tags: ["scandal", "mystery", "sweden", "hacker", "larsson"],
  },
  {
    title: "Rich Dad Poor Dad",
    author: "Robert T. Kiyosaki",
    genre: "Non-Fiction",
    year: 1997, pages: 207, rating: 4.1, price: 14.99,
    available: true, stock: 32,
    cover: "https://covers.openlibrary.org/b/id/8315603-L.jpg",
    description: "The story of two dads — one rich, one poor — reveals how the wealthy think about money differently. Kiyosaki's personal finance classic challenges conventional wisdom about work, investing, and building wealth.",
    isbn: "978-1-612-68017-8", language: "English", publisher: "Warner Books",
    tags: ["finance", "investing", "wealth", "education", "kiyosaki"],
  },
  {
    title: "The Power of Now",
    author: "Eckhart Tolle",
    genre: "Self-Help",
    year: 1997, pages: 236, rating: 4.3, price: 15.99,
    available: true, stock: 20,
    cover: "https://covers.openlibrary.org/b/id/551262-L.jpg",
    description: "A guide to enlightenment through living fully in the present moment. Tolle argues that most human suffering stems from the mind's compulsive thinking about past or future — and shows how to break free.",
    isbn: "978-1-57731-480-6", language: "English", publisher: "New World Library",
    tags: ["spirituality", "mindfulness", "meditation", "peace", "tolle"],
  },
  {
    title: "Thinking, Fast and Slow",
    author: "Daniel Kahneman",
    genre: "Non-Fiction",
    year: 2011, pages: 499, rating: 4.5, price: 20.99,
    available: true, stock: 16,
    cover: "https://covers.openlibrary.org/b/id/13290711-L.jpg",
    description: "Nobel laureate Kahneman reveals two systems driving thought: fast, intuitive System 1 and slow, deliberate System 2. Understanding their biases and interactions transforms how we make decisions.",
    isbn: "978-0-374-27563-1", language: "English", publisher: "Farrar, Straus and Giroux",
    tags: ["psychology", "decision making", "behavioral economics", "cognition"],
  },
  {
    title: "The Hitchhiker's Guide to the Galaxy",
    author: "Douglas Adams",
    genre: "Science Fiction",
    year: 1979, pages: 224, rating: 4.6, price: 12.99,
    available: true, stock: 24,
    cover: "https://covers.openlibrary.org/b/id/12986869-L.jpg",
    description: "Seconds before Earth is vaporized for a hyperspace bypass, Arthur Dent escapes with alien Ford Prefect. Their absurd odyssey across the galaxy proves the answer to life, the universe, and everything is 42.",
    isbn: "978-0-345-39180-3", language: "English", publisher: "Pan Books",
    tags: ["comedy", "space", "absurdist", "british humor", "adams"],
  },
  {
    title: "Animal Farm",
    author: "George Orwell",
    genre: "Classic",
    year: 1945, pages: 112, rating: 4.4, price: 9.49,
    available: true, stock: 28,
    cover: "https://covers.openlibrary.org/b/id/12629453-L.jpg",
    description: "A political satire in which farm animals overthrow their farmer to establish equality — only to watch the pigs become as tyrannical as the humans. A timeless allegory for revolution and corruption of power.",
    isbn: "978-0-452-28424-1", language: "English", publisher: "Secker & Warburg",
    tags: ["allegory", "politics", "communism", "satire", "orwell"],
  },
  {
    title: "Educated",
    author: "Tara Westover",
    genre: "Non-Fiction",
    year: 2018, pages: 352, rating: 4.6, price: 17.99,
    available: true, stock: 19,
    cover: "https://covers.openlibrary.org/b/id/8314077-L.jpg",
    description: "Born to survivalist parents in rural Idaho, Tara Westover never attended school. Through sheer determination and self-education she earned a PhD from Cambridge — a breathtaking memoir of reinvention.",
    isbn: "978-0-399-59050-4", language: "English", publisher: "Random House",
    tags: ["memoir", "education", "family", "resilience", "westover"],
  },
  {
    title: "The Kite Runner",
    author: "Khaled Hosseini",
    genre: "Fiction",
    year: 2003, pages: 372, rating: 4.5, price: 14.49,
    available: true, stock: 21,
    cover: "https://covers.openlibrary.org/b/id/14846827-L.jpg",
    description: "Amir, a privileged boy from Kabul, betrays his loyal servant Hassan. Decades later, haunted by guilt, he returns to Taliban-ruled Afghanistan seeking redemption — a devastating story of loyalty and atonement.",
    isbn: "978-1-594-48000-3", language: "English", publisher: "Riverhead Books",
    tags: ["afghanistan", "friendship", "redemption", "tragedy", "hosseini"],
  },
  {
    title: "Meditations",
    author: "Marcus Aurelius",
    genre: "Classic",
    year: 180, pages: 254, rating: 4.7, price: 10.99,
    available: true, stock: 30,
    cover: "https://covers.openlibrary.org/b/id/211529-L.jpg",
    description: "Written as private notes to himself, Roman Emperor Marcus Aurelius distills Stoic wisdom on discipline, humility, and virtue. Two millennia later, these reflections remain an unparalleled guide to living well.",
    isbn: "978-0-14-044140-6", language: "English", publisher: "Penguin Classics",
    tags: ["stoicism", "philosophy", "roman", "self-improvement", "marcus aurelius"],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
async function seed() {
  const uri = process.env.MONGODB_URI || "";

  if (!uri || uri.includes("your_mongodb") || uri.includes("<db_password>")) {
    console.error("\n❌  MONGODB_URI to'g'ri sozlanmagan!");
    console.log("📝  server/.env faylini oching va haqiqiy MongoDB Atlas URL yozing:");
    console.log("    MONGODB_URI=mongodb+srv://user:password@cluster.xxxxx.mongodb.net/booksdb\n");
    process.exit(1);
  }

  try {
    console.log("🔌  MongoDB ga ulanmoqda...");
    await mongoose.connect(uri);
    console.log("✅  MongoDB Atlas ga ulandi!\n");

    const existing = await Book.countDocuments();
    if (existing > 0) {
      console.log(`🗑️   Mavjud ${existing} ta kitob o'chirilmoqda...`);
      await Book.deleteMany({});
    }

    console.log("📚  30 ta kitob yozilmoqda...");
    const inserted = await Book.insertMany(books);

    console.log(`\n✅  ${inserted.length} ta kitob muvaffaqiyatli yozildi!\n`);
    console.log("📋  Kitoblar ro'yxati:");
    inserted.forEach((b, i) => {
      console.log(`  ${String(i + 1).padStart(2, " ")}. ${b.title} — ${b.author} ($${b.price})`);
    });

    await mongoose.disconnect();
    console.log("\n🔌  Ulanish yopildi. Seed tugadi! 🎉\n");
  } catch (err) {
    console.error("❌  Xatolik:", err.message);
    process.exit(1);
  }
}

seed();
