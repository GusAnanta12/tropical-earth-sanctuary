export interface ExperienceImage {
  src: string;
  alt: string;
}

export interface Experience {
  slug: string;
  kicker: string;
  category: "Culture" | "Craft" | "Nature";
  title: string;
  summary: string;
  description: string;
  duration: string;
  schedule: string;
  availableDays: number[];
  pricePerGuest: number;
  included: string[];
  images: ExperienceImage[];
}

export const EXPERIENCES: Experience[] = [
  {
    slug: "balinese-dance-evening",
    kicker: "01",
    category: "Culture",
    title: "Balinese Dance & Story Evening",
    summary:
      "Pertunjukan tari tradisional Bali di pendopo terbuka saat senja, diiringi gamelan hidup dan cahaya obor lembah.",
    description:
      "Duduk lebih dekat dengan para penari dan penabuh desa Sayan dalam pertunjukan intim tanpa panggung tinggi. Sebelum pertunjukan dimulai, Anda akan diperkenalkan pada makna gerakan, busana adat, dan kisah klasik di balik setiap tarian.",
    duration: "90 minutes",
    schedule: "Tue, Thu & Sat · 18.00 – 19.30 WITA",
    availableDays: [2, 4, 6],
    pricePerGuest: 650000,
    included: [
      "Welcome herbal infusion & traditional Balinese snacks",
      "Guided introduction to dance gestures & story",
      "Reserved front-row pavilion seating",
    ],
    images: [
      {
        src: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80",
        alt: "Suasana seni dan budaya Bali di pendopo terbuka saat senja",
      },
      {
        src: "https://images.unsplash.com/photo-1555400038-63f5ba517a47?auto=format&fit=crop&w=1200&q=80",
        alt: "Detail arsitektur tradisional dan suasana malam di Ubud",
      },
      {
        src: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=1200&q=80",
        alt: "Pemandangan pura dan cahaya hangat tradisional di Bali",
      },
    ],
  },
  {
    slug: "sayan-valley-walk",
    kicker: "02",
    category: "Nature",
    title: "Explore Sayan Valley & Estate",
    summary:
      "Jalan pagi santai menembus rumpun bambu, subak, dan aliran sungai di sekitar area resort bersama pemandu lokal.",
    description:
      "Berangkat sebelum matahari tinggi untuk menyusuri jalur setapak alami yang menghubungkan kebun organik resort, pura kecil di tepi lembah, dan terasering sawah tua. Rute disesuaikan dengan ritme Anda agar tetap terasa ringan dan meditatif.",
    duration: "2 hours",
    schedule: "Daily · 06.30 – 08.30 WITA",
    availableDays: [0, 1, 2, 3, 4, 5, 6],
    pricePerGuest: 480000,
    included: [
      "Local sanctuary guide",
      "Bamboo walking pole & chilled spring water",
      "Post-walk seasonal fruit & ginger tea",
    ],
    images: [
      {
        src: "https://images.unsplash.com/photo-1501179691627-eeaa65ea017c?auto=format&fit=crop&w=1200&q=80",
        alt: "Pemandangan hijau lembah dan hutan tropis di pagi hari",
      },
      {
        src: "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?auto=format&fit=crop&w=1200&q=80",
        alt: "Jalur jalan pagi di tengah terasering sawah Ubud",
      },
      {
        src: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?auto=format&fit=crop&w=1200&q=80",
        alt: "Suasana pepohonan rindang dan ketenangan alam Bali",
      },
    ],
  },
  {
    slug: "gamelan-music-session",
    kicker: "03",
    category: "Culture",
    title: "Traditional Gamelan Workshop",
    summary:
      "Belajar memainkan harmoni instrumen perunggu gamelan Bali secara langsung bersama maestro karawitan desa.",
    description:
      "Sesi pengenalan musik tradisional yang terbuka bagi pemula. Anda akan diajak memahami ritme dasar, cara memukul bilah logam dengan tenang, hingga memainkan satu pola melodi sederhana secara bersama-sama di bale musik terbuka.",
    duration: "75 minutes",
    schedule: "Mon, Wed & Fri · 15.00 – 16.15 WITA",
    availableDays: [1, 3, 5],
    pricePerGuest: 550000,
    included: [
      "Hands-on gamelan instrument access",
      "Guided session with local Balinese musicians",
      "Refreshing lemongrass & lime cooler",
    ],
    images: [
      {
        src: "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1200&q=80",
        alt: "Bale kayu terbuka dikelilingi tanaman tropis untuk sesi musik",
      },
      {
        src: "https://images.unsplash.com/photo-1577717903315-1691ae25ab3f?auto=format&fit=crop&w=1200&q=80",
        alt: "Suasana budaya tradisional Bali di area Ubud",
      },
      {
        src: "https://images.unsplash.com/photo-1532186651327-6ac23687d189?auto=format&fit=crop&w=1200&q=80",
        alt: "Detail ruang tradisional dan cahaya sore yang hangat",
      },
    ],
  },
  {
    slug: "natural-batik-craft",
    kicker: "04",
    category: "Craft",
    title: "Natural Dye Batik Making",
    summary:
      "Menggambar motif dengan canting dan malam hangat, lalu mewarnai kain katun organik menggunakan pigmen alam.",
    description:
      "Dipandu oleh perajin batik setempat, Anda akan mengenal teknik dasar membatik tulis dengan pewarna alami dari daun indigo, kunyit, dan kulit kayu. Kain hasil karya Anda akan dicuci dan dikeringkan untuk dibawa pulang sebagai kenang-kenangan.",
    duration: "2.5 hours",
    schedule: "Daily · 10.00 – 12.30 WITA",
    availableDays: [0, 1, 2, 3, 4, 5, 6],
    pricePerGuest: 750000,
    included: [
      "Organic cotton cloth & canting tools",
      "Natural botanical dye preparation",
      "Finished batik piece packed to take home",
    ],
    images: [
      {
        src: "https://images.unsplash.com/photo-1596402184320-417e7178b2cd?auto=format&fit=crop&w=1200&q=80",
        alt: "Karya kain dan kerajinan tradisional Indonesia",
      },
      {
        src: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1200&q=80",
        alt: "Proses kerajinan tangan dan pewarna alami di meja kayu",
      },
      {
        src: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1200&q=80",
        alt: "Tekstur kain dan detail seni kriya di ruang studio",
      },
    ],
  },
];