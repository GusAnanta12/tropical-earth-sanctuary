export type ExperienceCategory = "Wellness" | "Dining" | "Nature" | "Craft";

export interface Experience {
  slug: string;
  kicker: string;
  title: string;
  category: ExperienceCategory;
  duration: string;
  schedule: string;
  pricePerGuest: number;
  summary: string;
  description: string;
  included: string[];
  image: {
    src: string;
    alt: string;
  };
}

export const EXPERIENCES: Experience[] = [
  {
    slug: "morning-bamboo-walk",
    kicker: "EXPERIENCE 01",
    title: "Jalan Pagi Lembah Bambu",
    category: "Nature",
    duration: "90 menit",
    schedule: "Setiap hari, 06.30 WITA",
    pricePerGuest: 450000,
    summary:
      "Menyusuri setapak tanah merah di antara rumpun bambu petung sebelum matahari tinggi, ditemani pemandu botani lokal.",
    description:
      "Rute sepanjang tiga kilometer melewati jembatan bambu kecil, mata air tepi sungai, dan kebun rempah milik warga sekitar. Perjalanan berakhir di bale terbuka dengan segelas air kelapa muda hangat dan jahe bakar.",
    included: [
      "Pemandu lokal",
      "Tongkat jalan dari bambu",
      "Minuman jahe hangat setelah berjalan",
    ],
    image: {
      src: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1400&q=85",
      alt: "Setapak pagi di antara vegetasi tropis hijau gelap dan kabut tipis",
    },
  },
  {
    slug: "wood-fired-garden-table",
    kicker: "EXPERIENCE 02",
    title: "Meja Makan Kayu Bakar",
    category: "Dining",
    duration: "2 jam",
    schedule: "Rabu & Sabtu, 18.30 WITA",
    pricePerGuest: 950000,
    summary:
      "Makan malam enam hidangan dari hasil panen kebun pagi itu, dimasak perlahan di atas tungku kayu kopi dan daun pisang.",
    description:
      "Menu berganti mengikuti musim hujan dan kemarau di dataran tinggi tengah Bali. Seluruh bahan—mulai dari umbi bakar, ikan sungai segar, hingga sambal bongkot—disajikan di meja panjang kayu jati yang hanya menampung sepuluh tamu.",
    included: [
      "Enam hidangan musiman",
      "Infusi rempah dingin atau hangat",
      "Kartu menu cetak di atas kertas daur ulang",
    ],
    image: {
      src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1400&q=85",
      alt: "Meja makan kayu dengan hidangan lokal sederhana dalam cahaya temaram sore",
    },
  },
  {
    slug: "volcanic-stone-bath-ritual",
    kicker: "EXPERIENCE 03",
    title: "Ritual Air & Batu Lava",
    category: "Wellness",
    duration: "120 menit",
    schedule: "Berdasarkan janji, 10.00–17.00 WITA",
    pricePerGuest: 1200000,
    summary:
      "Kompres batu lava hangat, lulur beras merah dengan kunyit, dan berendam dalam bak batu berisi daun pandan serta sereh.",
    description:
      "Dilakukan di paviliun spa berdinding bambu tepat di atas aliran sungai kecil. Minyak pijat diracik segar setiap pagi dari kelapa kampung, kayu cendana, dan pala kering.",
    included: [
      "Pijat minyak hangat 75 menit",
      "Lulur beras merah dan rempah",
      "Berendam air hangat 30 menit",
      "Teh rosella setelah perawatan",
    ],
    image: {
      src: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1400&q=85",
      alt: "Ruang perawatan tenang dengan kain linen, batu hangat, dan cahaya alami",
    },
  },
  {
    slug: "terracotta-handbuilding",
    kicker: "EXPERIENCE 04",
    title: "Sesi Tanah Liat Terakota",
    category: "Craft",
    duration: "2 jam",
    schedule: "Selasa & Jumat, 14.00 WITA",
    pricePerGuest: 650000,
    summary:
      "Membentuk cangkir atau mangkuk kecil dengan tangan bersama perajin keramik lokal menggunakan tanah liat dari Tabanan.",
    description:
      "Kelas berlangsung di beranda studio yang sejuk dengan jumlah peserta paling banyak empat orang. Setelah proses pengeringan dan pembakaran tungku, karya dapat diambil atau dikirim ke alamat rumah.",
    included: [
      "Tanah liat lokal dan alat bentuk tangan",
      "Pendampingan perajin keramik",
      "Satu kali proses pembakaran tungku",
    ],
    image: {
      src: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=1400&q=85",
      alt: "Tangan sedang membentuk wadah keramik dari tanah liat basah di atas meja kayu",
    },
  },
];
