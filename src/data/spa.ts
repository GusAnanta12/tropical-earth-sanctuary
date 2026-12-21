export interface SpaImage {
  src: string;
  alt: string;
}

export interface SpaTreatment {
  slug: string;
  kicker: string;
  category: "Massage" | "Ritual" | "Botanical";
  title: string;
  summary: string;
  description: string;
  duration: string;
  schedule: string;
  pricePerGuest: number;
  included: string[];
  images: SpaImage[];
}

export const SPA_TREATMENTS: SpaTreatment[] = [
  {
    slug: "sayan-warm-stone-massage",
    kicker: "01",
    category: "Massage",
    title: "Sayan Warm Lava Stone",
    summary:
      "Pijat relaksasi mendalam menggunakan batu vulkanik hangat dari sungai Ubud dan minyak botani sereh-jahe.",
    description:
      "Perawatan dimulai dengan rendaman kaki garam laut dan irisan jeruk nipis di bale terbuka menghadap lembah. Batu lava yang dihangatkan secara perlahan ditempatkan di titik-titik ketegangan tubuh untuk melancarkan sirkulasi dan menenangkan sistem saraf.",
    duration: "90 minutes",
    schedule: "Daily · 09.00 – 20.00 WITA",
    pricePerGuest: 950000,
    included: [
      "Herbal foot bath & welcome ginger infusion",
      "90-minute full-body warm basalt stone massage",
      "Private valley-view treatment bale",
    ],
    images: [
      {
        src: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1200&q=80",
        alt: "Pijat batu hangat dan relaksasi spa di ruang tenang",
      },
      {
        src: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&w=1200&q=80",
        alt: "Suasana ruang spa minimalis dengan cahaya alami",
      },
      {
        src: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=1200&q=80",
        alt: "Minyak aromaterapi dan handuk linen untuk perawatan",
      },
    ],
  },
  {
    slug: "balinese-boreh-ritual",
    kicker: "02",
    category: "Ritual",
    title: "Traditional Balinese Boreh",
    summary:
      "Lulur rempah hangat khas petani Bali—cengkeh, kunyit, dan kayu manis—untuk memulihkan energi tubuh.",
    description:
      "Terinspirasi dari ramuan tradisional desa setelah bekerja di sawah, boreh diracik segar setiap pagi. Setelah tubuh dibalur rempah dan didiamkan sejenak, sesi diakhiri dengan pijat ringan dan berendam bunga di bak batu alami.",
    duration: "120 minutes",
    schedule: "Daily · 10.00 – 18.00 WITA",
    pricePerGuest: 1250000,
    included: [
      "Freshly ground Balinese spice body wrap",
      "60-minute gentle restorative massage",
      "Warm floral stone bath & turmeric jamu",
    ],
    images: [
      {
        src: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80",
        alt: "Bak mandi batu alami dengan bunga tropis untuk berendam",
      },
      {
        src: "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1200&q=80",
        alt: "Suasana mandi rempah dan relaksasi air hangat",
      },
      {
        src: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1200&q=80",
        alt: "Bahan botani dan rempah alami yang diracik segar",
      },
    ],
  },
  {
    slug: "botanical-sound-facial",
    kicker: "03",
    category: "Botanical",
    title: "Botanical Calm Facial",
    summary:
      "Perawatan wajah lembut menggunakan ekstrak lidah buaya, kamomil, dan pijat titik wajah untuk kulit lebih segar.",
    description:
      "Dirancang untuk mengembalikan kelembapan alami kulit setelah perjalanan jauh atau paparan matahari tropis. Tanpa bahan kimia keras, seluruh masker dan kompres dibuat dari tanaman organik kebun resort.",
    duration: "60 minutes",
    schedule: "Daily · 09.00 – 19.00 WITA",
    pricePerGuest: 780000,
    included: [
      "Skin consultation & gentle botanical cleansing",
      "Organic aloe & chamomile soothing mask",
      "Neck, shoulder & scalp tension release",
    ],
    images: [
      {
        src: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1200&q=80",
        alt: "Sesi perawatan wajah botani dengan suasana menenangkan",
      },
      {
        src: "https://images.unsplash.com/photo-1552693673-1bf958298935?auto=format&fit=crop&w=1200&q=80",
        alt: "Handuk hangat dan produk alami untuk perawatan kulit",
      },
      {
        src: "https://images.unsplash.com/photo-1519415510236-718bdfcd89c8?auto=format&fit=crop&w=1200&q=80",
        alt: "Detail elemen spa dan suasana tenang",
      },
    ],
  },
];