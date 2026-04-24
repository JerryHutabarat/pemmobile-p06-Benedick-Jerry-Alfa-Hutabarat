# ShopList App - Pemrograman Mobile Pertemuan 6

## Nama & NIM
- **Nama:** Benedick Jerry Alfa Hutabarat
- **NIM:** 243303621281

---

## Deskripsi Aplikasi

ShopList App adalah aplikasi katalog produk mini berbasis React Native yang menampilkan berbagai produk dari kategori fashion, gadget, makanan, minuman, sepatu, dan aksesoris. Dibuat sebagai implementasi FlatList, SectionList, dan berbagai fitur interaktif ala Shopee.

---

## Fitur yang Diimplementasikan

### Wajib (R1–R6)
- [x] **R1** — FlatList dengan 16 produk dummy (melebihi minimum 12)
- [x] **R2** — Custom `ProductCard` component di file terpisah `components/ProductCard.js`
- [x] **R3** — `keyExtractor` menggunakan `item.id` (string unik)
- [x] **R4** — `ListEmptyComponent` dengan icon 🔍 + pesan + tombol reset
- [x] **R5** — Search real-time berdasarkan nama produk (update tiap ketikan)
- [x] **R6** — Pull-to-Refresh dengan `onRefresh` & `refreshing` bawaan FlatList

### Bonus (E1–E4)
- [x] **E1** — Filter Kategori: chip scrollable (Semua, Fashion, Sepatu, Gadget, Aksesoris, Makanan, Minuman)
- [x] **E2** — Toggle List/Grid View: tombol toggle ☰ / ⊞ di header, menggunakan `numColumns`
- [x] **E3** — SectionList Mode: tombol § di header untuk tampilan per kategori
- [x] **E4** — Sort Produk: Default, Harga ↑, Harga ↓, Rating ↑

---

## Struktur Folder

```
ShopList-App/
├── App.js                  ← Entry point utama, semua logika state
├── README.md               ← Dokumentasi project
├── data/
│   └── products.js         ← 14 produk dummy + array CATEGORIES
└── components/
    ├── ProductCard.js      ← Komponen card 
    └── SearchBar.js        ← Komponen search bar + clear button
```

---

## Screenshot

### Tampilan Utama
> *[D:\pertemuan6\P06-FlatList\assets\Screenshot-Home.jpeg]*

### Tampilan Full 
> *[D:\pertemuan6\P06-FlatList\assets\Screenshot-HomeShop.jpeg]*

### Tampilan Search — Saat Ada Hasil
> *[D:\pertemuan6\P06-FlatList\assets\Screenshot-SearchBar.jpeg]*

### Tampilan Empty State — Saat Tidak Ada Hasil
> *[D:\pertemuan6\P06-FlatList\assets\Screenshot-SearchBar-Nihil.jpeg]*


## Cara Menjalankan

### Lokal (Expo Go)
```bash
# 1. Clone repo
git clone https://github.com/[username]/pemmobile-p06-benedick-jerry-alfa-hutabarat.git

# 2. Masuk ke folder project
cd pemmobile-p06-benedick-jerry-alfa-hutabarat

# 3. Install dependencies
npm install

# 4. Jalankan Expo
npx expo start

# 5. Scan QR Code dengan Expo Go di HP
```

### Expo Snack (Online)
Buka link berikut di browser:  
👉 `https://snack.expo.dev/@jerryhutabarat/p06-flatlistshop`

---

## Teknologi yang Digunakan

| Teknologi | Versi | Kegunaan |
|-----------|-------|----------|
| React Native | 0.74+ | Framework utama |
| Expo | 51+ | Development environment |
| React Hooks | — | `useState`, `useMemo`, `useCallback` |
| FlatList | built-in | Tampilan grid/list produk |
| SectionList | built-in | Tampilan per kategori |

---

## Catatan Teknis

- `useMemo` digunakan untuk mengoptimasi filter + search + sort agar tidak re-render berlebihan
- `ProductCard` mendukung dua mode tampilan: **Grid** (gambar atas)