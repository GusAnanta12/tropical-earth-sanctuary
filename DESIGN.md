---
name: Tropical Earth Sanctuary
description: Editorial botanical resort design system — warm alabaster surfaces, organic forest & terracotta accents, zero-shadow hairline geometry, and calm intentional motion
colors:
  surface: "#F7F5F0"
  surface-alt: "#EFECE6"
  surface-dark: "#1C241E"
  ink-primary: "#1C241E"
  ink-muted: "#555E57"
  ink-subtle: "#7A827B"
  accent-green: "#2F4838"
  accent-green-hover: "#24382B"
  accent-clay: "#B87D52"
  accent-clay-hover: "#9F6A42"
  accent-clay-deep: "#8E603F"
  border-sand: "#E5E0D8"
  border-strong: "#CFC7BA"
  border-dark: "#323D35"
  accent-success: "#2F5E41"
  accent-success-bg: "#EEF4F0"
  accent-success-border: "#A8C6B2"
  accent-warning: "#9A6728"
  accent-warning-bg: "#FAF5EB"
  accent-warning-border: "#E0C8A0"
  accent-danger: "#9E3A2F"
  accent-danger-bg: "#FBF0EE"
  accent-danger-border: "#E3B2AC"
typography:
  display:
    fontFamily: 'var(--font-cormorant), Georgia, serif'
    fontSize: "clamp(3rem, 7vw, 6.5rem)"
    fontWeight: 400
    lineHeight: 0.98
    letterSpacing: "-0.025em"
  headline:
    fontFamily: 'var(--font-cormorant), Georgia, serif'
    fontSize: "clamp(2rem, 4vw, 3.25rem)"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  title:
    fontFamily: 'var(--font-cormorant), Georgia, serif'
    fontSize: "1.5rem"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  body:
    fontFamily: 'var(--font-jakarta), Arial, sans-serif'
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "0em"
  body-sm:
    fontFamily: 'var(--font-jakarta), Arial, sans-serif'
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0.01em"
  label:
    fontFamily: 'var(--font-jakarta), Arial, sans-serif'
    fontSize: "0.6875rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.18em"
  tabular:
    fontFamily: 'var(--font-jakarta), Arial, sans-serif'
    fontSize: "0.9375rem"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "0.02em"
rounded:
  none: "0px"
  sm: "2px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  2xl: "48px"
  3xl: "72px"
  4xl: "112px"
components:
  button-primary:
    backgroundColor: "{colors.accent-green}"
    textColor: "{colors.surface}"
    rounded: "{rounded.none}"
    height: "48px"
    padding: "0 28px"
  button-primary-hover:
    backgroundColor: "{colors.accent-green-hover}"
    textColor: "{colors.surface}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink-primary}"
    borderColor: "{colors.border-strong}"
    rounded: "{rounded.none}"
    height: "48px"
    padding: "0 28px"
  button-underline:
    backgroundColor: "transparent"
    textColor: "{colors.ink-primary}"
    borderBottomColor: "{colors.ink-primary}"
    borderBottomWidth: "1px"
    rounded: "{rounded.none}"
    padding: "6px 0"
  input-field:
    backgroundColor: "transparent"
    textColor: "{colors.ink-primary}"
    borderBottomColor: "{colors.border-strong}"
    borderBottomWidth: "1px"
    rounded: "{rounded.none}"
    height: "44px"
    padding: "0 4px"
  card-villa:
    backgroundColor: "transparent"
    borderColor: "{colors.border-sand}"
    borderWidth: "1px"
    rounded: "{rounded.none}"
  modal-dialog:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.border-strong}"
    borderWidth: "1px"
    rounded: "{rounded.none}"
    backdropColor: "rgba(28, 36, 30, 0.55)"
---

# Design System: Tropical Earth Sanctuary

## 1. Overview & North Star

**Creative North Star: "Editorial Botanical Retreat"**

Website resort ini mengusung estetika majalah arsitektur dan *eco-luxury hospitality* yang tenang, hangat, dan membumi. Desain dirancang untuk menonjolkan fotografi alam, tekstur kayu, cahaya pagi, dan ketenangan ruang tanpa kebisingan visual aplikasi web konvensional.

Desain ini secara tegas menolak tampilan *"AI slop"* (gradien neon/ungu, kartu putih dengan bayangan tebal, sudut pill membulat berlebihan, dan grid 3 kolom simetris generik). Sebagai gantinya, seluruh antarmuka berpegang pada 4 pilar:
- **Palet Organik Hangat:** Dominasi *Warm Alabaster* (`#F7F5F0`) dan *Deep Forest Charcoal* (`#1C241E`), dilengkapi aksen *Canopy Green* (`#2F4838`) dan *Raw Teak / Terracotta* (`#B87D52`).
- **Sudut Siku Editorial (`rounded-none`):** Seluruh tombol, input, foto, kartu, dan modal menggunakan sudut tajam `0px` (maksimal `2px` bila benar-benar diperlukan).
- **Zero-Shadow Doctrine:** Tidak ada `shadow-md`, `shadow-lg`, atau *floating drop shadows*. Hierarki dibangun murni lewat *whitespace* lega, pergantian warna permukaan, dan garis rambut 1px (`border-sand`).
- **Gerak Tenang & Organik (Calm Motion Layer):** Transisi lambat dan halus seperti hembusan angin—bukan animasi memantul atau terburu-buru.

---

## 2. Color System

### 2.1 Surfaces & Neutrals
- **Warm Alabaster** (`#F7F5F0` / `bg-surface`): Latar belakang kanvas utama. Memberi kehangatan kertas editorial dan jauh lebih nyaman di mata dibanding `#FFFFFF` murni.
- **Soft Linen** (`#EFECE6` / `bg-surface-alt`): Latar belakang *section* alternatif untuk menciptakan ritme visual tanpa perlu garis pemisah tebal.
- **Deep Forest Charcoal** (`#1C241E` / `bg-surface-dark`): Digunakan untuk *footer*, banner kontras tinggi, atau tombol gelap alternatif.

### 2.2 Typography & Ink
- **Ink Primary** (`#1C241E` / `text-ink`): Judul utama, nama vila, harga, dan teks penting.
- **Ink Muted** (`#555E57` / `text-ink-muted`): Paragraf deskripsi, metadata kamar, dan teks pendukung (kontras aman terhadap `#F7F5F0`).
- **Ink Subtle** (`#7A827B` / `text-ink-subtle`): Ikon dekoratif tipis atau catatan kaki sekunder. Hindari untuk teks paragraf utama.

### 2.3 Brand Accents
- **Canopy Green** (`#2F4838` / `bg-accent-green`): Aksen utama untuk tombol CTA primer, *active state* navigasi, dan highlight pilihan.
- **Raw Teak / Terracotta** (`#B87D52` / `text-accent-clay`): Aksen sekunder untuk garis tipis penanda, elemen dekoratif, dan kata *italic* pada teks **besar** (judul hero/headline). Rasio kontras ±3,2:1, jadi **tidak boleh** dipakai untuk teks kecil.
- **Terracotta Deep** (`#8E603F` / `text-accent-clay-deep`): Versi lebih gelap dari terracotta untuk **teks kecil** seperti *kicker label* dan tautan hover. Kontras ±4,95:1 terhadap `bg-surface` dan ±4,57:1 terhadap `bg-surface-alt` (lolos WCAG AA).

### 2.4 Hairline Borders
- **Warm Sand** (`#E5E0D8` / `border-border-sand`): Garis pembatas struktural 1px antar baris, kartu, dan section.
- **Border Strong** (`#CFC7BA` / `border-border-strong`): Garis bawah input formulir, border tombol sekunder, dan outline modal.

### 2.5 Named Rules
- **No Pure White / Pure Black Rule:** Dilarang menggunakan `bg-white` (`#FFFFFF`) atau `text-black` (`#000000`). Selalu gunakan `bg-surface` dan `text-ink`.
- **The Terracotta Discipline:** Warna `accent-clay` (`#B87D52`) tidak boleh digunakan untuk memblok seluruh latar belakang *section* besar. Gunakan sebagai aksen tipis yang elegan.
- **The Small-Text Contrast Rule:** Teks di bawah 18px (atau 14px tebal) wajib memakai warna dengan kontras ≥ 4,5:1. Untuk terracotta gunakan `text-accent-clay-deep`, bukan `text-accent-clay`. `text-ink-subtle` (±3,6:1) hanya untuk placeholder dan hiasan, bukan informasi penting.

---

## 3. Typography & Hierarchy

### 3.1 Font Families
- **Display & Heading:** `Cormorant Garamond` (`font-serif`) — dikonfigurasi via `next/font/google` dengan weight `300, 400, 500, 600` serta dukungan `normal` & `italic`.
- **Body, UI & Tabular:** `Plus Jakarta Sans` (`font-sans`) — untuk paragraf panjang, tombol, navigasi, dan angka harga (`tabular-nums`).

### 3.2 Typographic Scale & Roles

| Token / Peran | Ukuran & Bobot | Tracking & Leading | Transformasi | Penggunaan |
| :--- | :--- | :--- | :--- | :--- |
| **Display Hero** | `clamp(3rem, 7vw, 6.5rem)` / 400 (Serif) | `-0.025em`, Leading `0.98` | Sentence case + *italic* aksen | Headline utama Hero Section. |
| **Headline** | `clamp(2rem, 4vw, 3.25rem)` / 400 (Serif) | `-0.02em`, Leading `1.08` | Sentence case | Judul tiap section & nama vila di halaman detail. |
| **Title** | `1.5rem` (24px) / 500 (Serif) | `-0.01em`, Leading `1.2` | Sentence case | Nama vila pada kartu katalog & judul kartu pengalaman. |
| **Body** | `0.9375rem` (15px) / 400 (Sans) | `0em`, Leading `1.65` | Normal | Deskripsi filosofi resort, detail vila, ulasan tamu. |
| **Label / Kicker** | `0.6875rem` (11px) / 600 (Sans) | `0.18em`, Leading `1.0` | `uppercase` | Kicker di atas judul ("THE SANCTUARY", "VILLA 01"), berwarna `text-accent-clay-deep`. |
| **Price / Tabular** | `0.9375rem` (15px) / 500 (Sans) | `0.02em`, `tabular-nums` | Normal | Tarif per malam, kapasitas tamu, luas bangunan (m²). |

---

## 4. Motion & Calm Interaction Layer

Menggunakan prinsip **"Unhurried Hospitality Motion"** (via Framer Motion + Lenis smooth scroll):
- **Easing Curve Baku:** `[0.22, 1, 0.36, 1]` (berhenti perlahan dan lembut, tanpa efek memantul/bounce).
- **Fade-Up Reveal:** Elemen teks dan section masuk dengan `opacity: 0 -> 1` dan `y: 24px -> 0` berdurasi `0.85s` saat masuk viewport (`viewport={{ once: true, amount: "some" }}`).
- **Image Hover Zoom:** Gambar kartu vila membesar sangat halus (`scale(1.04)`) dalam `0.9s` saat di-hover.
- **Underline Slide CTA:** Tautan bergaris bawah memiliki animasi garis halus dari kiri ke kanan saat di-hover.
- **Reduced Motion:** Wajib menghormati `@media (prefers-reduced-motion: reduce)`.

---

## 5. Layout, Grid & Spatial Rhythm

- **Container Editorial:** `max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12`.
- **Vertical Rhythm:** Jarak antar *section* utama harus lega: `py-20 md:py-28 lg:py-36`.
- **Asymmetric Composition:** Prioritaskan tata letak asimetris dibanding grid simetris kaku (misal: 1 foto vertikal besar `aspect-[3/4]` di kiri dengan teks pendek rata bawah di kanan, atau rasio kolom `7:5`).
- **Detail Vila Split Layout:** Kolom kiri berisi galeri foto + deskripsi + fasilitas, kolom kanan adalah *Sticky Booking Summary* (`lg:sticky lg:top-28`) berbingkai `border border-border-sand`.

---

## 6. Component Specifications

### 6.1 Buttons
- **Primary:** `bg-accent-green text-surface h-12 px-7 text-xs uppercase tracking-[0.16em] font-medium hover:bg-accent-green-hover transition-colors rounded-none`.
- **Secondary:** `border border-border-strong text-ink h-12 px-7 text-xs uppercase tracking-[0.16em] font-medium hover:border-ink transition-colors rounded-none`.
- **Underline Link:** Teks kecil uppercase dengan `border-b border-ink pb-1.5 hover:text-accent-clay-deep hover:border-accent-clay-deep transition-colors`.

### 6.2 Form Inputs
- Bergaya minimalis editorial: `bg-transparent border-0 border-b border-border-strong focus:border-ink focus:outline-none rounded-none h-11 px-1 text-ink placeholder:text-ink-subtle`.

### 6.3 Navbar
- Transparan dengan teks terang (`text-surface`) saat berada di atas Hero foto gelap.
- Berubah halus menjadi `bg-surface/95 backdrop-blur-sm border-b border-border-sand text-ink` saat halaman di-scroll.

---

## 7. Do's and Don'ts (Guardrails untuk AI Agent)

### Do:
- **Do** selalu gunakan token warna yang sudah didefinisikan (`bg-surface`, `text-ink`, `bg-accent-green`, `text-accent-clay`, `border-border-sand`).
- **Do** gunakan `font-serif` (`Cormorant Garamond`) hanya untuk heading/display/judul, dan sisipkan satu kata `italic` secara selektif untuk kesan editorial.
- **Do** gunakan sudut siku `rounded-none` pada foto, tombol, kartu, input, dan modal.
- **Do** berikan *whitespace* yang lega di setiap section.
- **Do** gunakan `next/image` dengan rasio aspek konsisten (`aspect-[4/5]`, `aspect-[16/10]`, `aspect-[3/4]`).
- **Do** pakai `text-accent-clay-deep` untuk teks kecil berwarna terracotta.
- **Do** pastikan setiap elemen interaktif punya status fokus keyboard yang jelas (lihat bagian 11).

### Don't:
- **Don't** gunakan `bg-white`, `text-black`, `bg-gray-*`, atau warna neon/ungu/biru default Tailwind.
- **Don't** gunakan `shadow-sm`, `shadow-md`, `shadow-lg`, atau efek *glow*.
- **Don't** gunakan `rounded-md`, `rounded-lg`, `rounded-xl`, atau `rounded-full` untuk kartu/tombol/foto.
- **Don't** membuat tata letak 3 kolom kotak berjejer yang seragam dan padat tanpa variasi ritme.
- **Don't** menambahkan fitur, badge, atau dekorasi ikon yang tidak diminta.
- **Don't** pakai `text-accent-clay` untuk teks kecil.
- **Don't** pakai kalimat generik dari daftar larangan copy (lihat bagian 9).

---

## 8. Photography & Imagery

- Foto adalah tokoh utama: besar, tanpa bingkai dekoratif, banyak yang *full-bleed*.
- Gunakan campuran rasio (`aspect-[3/4]` potret berdampingan dengan `aspect-[16/10]` lanskap). Jangan semua sama.
- Warna foto diseragamkan: hangat, kontras lembut, bayangan tidak hitam pekat. Cahaya alami (pagi atau sore).
- Subjek yang diutamakan: material (kayu, batu, kapur), vegetasi, ruang kosong, detail tangan dan makanan. Hindari pose wisatawan.
- Semua gambar lewat `next/image`. Foto hero memakai `priority`; sisanya dimuat lazy dengan `sizes` yang benar.
- `alt` wajib dan deskriptif (apa yang terlihat), bukan "gambar vila". Gambar murni dekoratif memakai `alt=""`.
- Dilarang: foto stok generik (orang tersenyum di kolam, minuman koktail dengan latar pantai), ikon emoji atau ilustrasi 3D generik sebagai pengganti foto.
- Simpan sumber dan fotografer setiap foto untuk bagian Kredit di README.

---

## 9. Voice & Copywriting

- Pendek, konkret, spesifik pada tempat: bambu, kabut, mata air, jati, batu lava. Bukan "surga".
- Kalimat deklaratif yang tenang. Tanpa tanda seru, tanpa superlatif ("terbaik", "termewah").
- Tamu sasaran sudah mengenal Bali: jangan menjelaskan hal yang sudah mereka tahu.
- Kicker (label kecil) singkat dan netral: "THE SANCTUARY", "VILLA 01".
- Konten ditulis dalam dua bahasa (ID/EN) bila fitur bahasa sudah ditambahkan. Terjemahan Inggris ditulis dan dibaca ulang sendiri, bukan dibiarkan mentah dari mesin.

**Frasa terlarang:** "Experience Paradise", "Escape the Ordinary", "Your Perfect Getaway", "Discover", "Unwind", "Luxury Redefined", "Hidden Gem".

---

## 10. Interactive Features

Prioritas: interaksi yang berguna, bukan hiasan. Semua fitur mengikuti token dan aturan gerak di bagian 4.

1. **Katalog vila (`/villas`):** filter kategori (All, Forest View, Pool Villa, Sanctuary Suite). Tombol filter memakai `aria-pressed`, hasil berubah tanpa memuat ulang halaman, dan ada keadaan kosong yang jelas.
2. **Galeri vila (`/villas/[slug]`):** klik foto membuka lightbox. Navigasi dengan panah keyboard, `Esc` menutup, fokus terkunci di dalam dialog dan dikembalikan saat ditutup, serta bisa digeser di HP.
3. **Form inquiry (`/contact`):** label terlihat, pemilih tanggal check-in/out, jumlah tamu, validasi per kolom dengan pesan jelas, dan status sukses/gagal memakai token `accent-success` dan `accent-danger`. Lindungi dari spam (honeypot).
4. **Navigasi:** navbar berubah dari transparan ke solid saat scroll (bagian 6.3). Menu HP mudah dijangkau dan bisa ditutup dengan `Esc`.
5. **Rencana tahap lanjut:** toggle bahasa ID/EN dan peta lokasi dengan petunjuk arah.

---

## 11. Accessibility & Definition of Done

**Fokus keyboard:** gunakan `outline` 2px berwarna `accent-green` dengan `outline-offset: 2px` (bukan `box-shadow`). Jangan pernah menghapus outline tanpa pengganti.

**Setiap halaman dianggap selesai bila:**

- [ ] Lighthouse: Performance ≥ 90, Accessibility ≥ 95, SEO ≥ 95
- [ ] Nyaman di 375px, 768px, dan 1280px+
- [ ] Semua elemen interaktif bisa dipakai dengan keyboard dan fokusnya terlihat
- [ ] Kontras teks ≥ 4,5:1 (teks kecil), `alt` gambar terisi
- [ ] `prefers-reduced-motion` dihormati
- [ ] Tidak ada warna, radius, atau bayangan di luar token
- [ ] Tidak ada frasa dari daftar terlarang