export type VillaCategory = "Forest View" | "Pool Villa" | "Sanctuary Suite";

export interface VillaImage {
  src: string;
  alt: string;
  aspect: "portrait" | "landscape";
}

export interface Villa {
  slug: string;
  kicker: string;
  name: string;
  category: VillaCategory;
  location: string;
  pricePerNight: number;
  guests: number;
  bedrooms: number;
  sizeSqm: number;
  shortDescription: string;
  description: string;
  materials: string[];
  amenities: string[];
  featured: boolean;
  coverImage: VillaImage;
  gallery: VillaImage[];
}

export const VILLA_CATEGORIES: ReadonlyArray<"All" | VillaCategory> = [
  "All",
  "Forest View",
  "Pool Villa",
  "Sanctuary Suite",
];

export const VILLAS: Villa[] = [
  {
    slug: "teak-canopy-pavilion",
    kicker: "VILLA 01",
    name: "Teak Canopy Pavilion",
    category: "Forest View",
    location: "Lereng Utara, Sayan",
    pricePerNight: 4800000,
    guests: 2,
    bedrooms: 1,
    sizeSqm: 96,
    shortDescription:
      "Paviliun kayu jati daur ulang yang menghadap langsung ke tajuk bambu dan kabut pagi lembah Ayung.",
    description:
      "Dibangun di atas tiang batu lava tanpa memotong pohon di sekitarnya. Pintu lipat kayu membuka penuh ke beranda timur, membiarkan angin lembah dan suara aliran air mengisi ruangan sepanjang hari. Kamar mandi semi-terbuka memakai dinding kapur bertekstur dan bak batu pahat.",
    materials: ["Kayu jati tua", "Batu lava hitam", "Dinding kapur", "Atap alang-alang"],
    amenities: [
      "Beranda menghadap lembah bambu",
      "Bak rendam batu pahat outdoor",
      "Tempat tidur king dengan kelambu linen",
      "Sarapan pagi di teras vila",
      "Kopi Kintamani seduh manual",
      "Wi-Fi serat optik di area kerja",
    ],
    featured: true,
    coverImage: {
      src: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1400&q=85",
      alt: "Interior kamar vila kayu jati dengan linen hangat dan cahaya pagi dari jendela besar",
      aspect: "portrait",
    },
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1400&q=85",
        alt: "Tempat tidur berlinen terang di dalam paviliun kayu jati",
        aspect: "landscape",
      },
      {
        src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85",
        alt: "Teras kayu terbuka menghadap pepohonan tropis yang rimbun",
        aspect: "landscape",
      },
      {
        src: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1400&q=85",
        alt: "Sudut ruang duduk tenang dengan meja kayu rendah dan dinding berwarna tanah",
        aspect: "portrait",
      },
    ],
  },
  {
    slug: "lava-stone-pool-villa",
    kicker: "VILLA 02",
    name: "Lava Stone Pool Villa",
    category: "Pool Villa",
    location: "Teras Tengah, Penestanan",
    pricePerNight: 6500000,
    guests: 2,
    bedrooms: 1,
    sizeSqm: 138,
    shortDescription:
      "Vila beratap miring dengan kolam air asin berlapis batu hijau Sukabumi dan halaman tertutup dinding batu.",
    description:
      "Kolam sepanjang dua belas meter memanjang tepat di depan ruang tidur utama, dikelilingi pohon kamboja dan pakis liar. Dinding pembatas dari batu lava menjaga keheningan tanpa menghalangi cahaya sore masuk ke pelataran kayu ulin.",
    materials: ["Batu hijau Sukabumi", "Kayu ulin", "Batu lava", "Linen alami"],
    amenities: [
      "Kolam renang air asin pribadi 12 meter",
      "Dek kayu ulin dengan kursi jemur rendah",
      "Pancuran hujan di taman dalam",
      "Ruang duduk terbuka dengan kipas langit-langit",
      "Sarapan pagi dan teh sereh sore",
      "Akses langsung ke jalur jalan kaki sungai",
    ],
    featured: true,
    coverImage: {
      src: "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1400&q=85",
      alt: "Kolam renang pribadi tenang berlapis batu alami di tepi vegetasi tropis",
      aspect: "landscape",
    },
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1400&q=85",
        alt: "Kolam batu hijau dengan bayangan daun kelapa di permukaan air",
        aspect: "landscape",
      },
      {
        src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85",
        alt: "Ruang transisi antara kamar tidur dan dek kolam di bawah atap kayu",
        aspect: "landscape",
      },
      {
        src: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1400&q=85",
        alt: "Pelataran kolam sore hari dengan cahaya hangat mengenai dinding batu",
        aspect: "portrait",
      },
    ],
  },
  {
    slug: "spring-water-suite",
    kicker: "VILLA 03",
    name: "Spring Water Suite",
    category: "Sanctuary Suite",
    location: "Tepi Mata Air, Campuhan",
    pricePerNight: 5400000,
    guests: 3,
    bedrooms: 1,
    sizeSqm: 112,
    shortDescription:
      "Suite berdinding tanah padat di dekat mata air alami, dirancang untuk cahaya lembut dan udara sejuk sepanjang musim.",
    description:
      "Struktur utama memanfaatkan dinding kapur tebal yang menahan panas siang dan menjaga ruangan tetap sejuk saat malam turun. Dari ruang baca di sisi barat, terdengar aliran mata air jernih yang mengalir di antara bebatuan lumut.",
    materials: ["Plaster kapur", "Bambu petung", "Terakota bakar", "Kayu merbau"],
    amenities: [
      "Ruang baca dengan daybed linen",
      "Jendela setinggi langit-langit ke taman lumut",
      "Peralatan seduh teh herbal lokal",
      "Bak mandi teraso dengan garam laut Bali",
      "Sarapan musiman dari kebun resort",
      "Layanan pembersihan kamar dua kali sehari",
    ],
    featured: true,
    coverImage: {
      src: "https://images.unsplash.com/photo-1615460549969-36fa19521a4f?auto=format&fit=crop&w=1400&q=85",
      alt: "Suite berdinding kapur hangat dengan sinar matahari lembut dan perabot kayu minimalis",
      aspect: "portrait",
    },
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1615460549969-36fa19521a4f?auto=format&fit=crop&w=1400&q=85",
        alt: "Interior tenang suite dengan palet warna pasir dan kayu alami",
        aspect: "portrait",
      },
      {
        src: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=85",
        alt: "Sudut ruang baca dengan kursi kayu rendah dan keramik terakota",
        aspect: "landscape",
      },
      {
        src: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=1400&q=85",
        alt: "Teras batu menghadap aliran air dan dedaunan hijau gelap",
        aspect: "landscape",
      },
    ],
  },
  {
    slug: "ridge-two-bedroom-residence",
    kicker: "VILLA 04",
    name: "Ridge Two-Bedroom Residence",
    category: "Pool Villa",
    location: "Punggungan Barat, Sayan",
    pricePerNight: 11200000,
    guests: 4,
    bedrooms: 2,
    sizeSqm: 224,
    shortDescription:
      "Dua paviliun tidur yang dihubungkan jembatan kayu di atas taman pakis, lengkap dengan ruang makan panjang dan kolam pribadi.",
    description:
      "Dirancang untuk keluarga kecil atau dua pasangan yang menginginkan ruang bersama sekaligus privasi penuh. Paviliun tengah memiliki meja makan kayu suar utuh yang menghadap langsung ke lembah hijau saat matahari terbenam di balik punggungan bukit.",
    materials: ["Kayu suar", "Sirap kayu ulin", "Batu andesit", "Bambu tali"],
    amenities: [
      "Dua kamar tidur king dengan kamar mandi terpisah",
      "Kolam renang infinity menghadap punggungan barat",
      "Meja makan kayu suar untuk enam orang",
      "Dapur kecil dengan bahan rempah lokal",
      "Tuan rumah vila pribadi selama menginap",
      "Antar-jemput bandara satu arah",
    ],
    featured: false,
    coverImage: {
      src: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1400&q=85",
      alt: "Arsitektur vila tropis dua lantai dengan kolam panjang di tepi bukit hijau",
      aspect: "landscape",
    },
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1400&q=85",
        alt: "Fasad paviliun utama dan kolam menghadap lereng lembah",
        aspect: "landscape",
      },
      {
        src: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=85",
        alt: "Jalur taman batu menuju paviliun tidur kedua di antara pepohonan",
        aspect: "landscape",
      },
      {
        src: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1400&q=85",
        alt: "Detail dinding kayu dan ruang makan terbuka menghadap halaman",
        aspect: "portrait",
      },
    ],
  },
];

export function getVillaBySlug(slug: string): Villa | undefined {
  return VILLAS.find((villa) => villa.slug === slug);
}
