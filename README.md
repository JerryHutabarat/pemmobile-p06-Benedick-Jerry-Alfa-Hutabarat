# ShopList App - Pemrograman Mobile Pertemuan 6

## Nama & NIM
- **Nama:** Benedick Jerry Alfa Hutabarat
- **NIM:** 243303621281

---

## Deskripsi Aplikasi

ShopList App adalah aplikasi katalog produk mini berbasis React Native yang menampilkan berbagai produk dari kategori fashion, elektronik, sepatu, dan aksesoris. Dibuat sebagai implementasi FlatList, SectionList, dan berbagai fitur interaktif ala Shopee.

---

## Fitur yang Diimplementasikan

### Wajib (R1–R6)
- [x] **R1** — FlatList dengan 14 produk dummy (melebihi minimum 12)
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
> <img width="702" height="1600" alt="Screenshot-Home" src="https://github.com/user-attachments/assets/945f4883-fb20-4c7e-83fb-8c9e822af440" />


### Tampilan Full 
> *[<img width="208" height="1280" alt="Screenshot-HomeShop" src="https://github.com/user-attachments/assets/a11f0332-d15e-49df-83d6-f23293dba387" />
]*

### Tampilan Search — Saat Ada Hasil
> *[<img width="702" height="1600" alt="Screenshot-SearchBar" src="https://github.com/user-attachments/assets/d9b4df3a-6c98-4189-8f04-0e2733c48028" />
]*

### Tampilan Empty State — Saat Tidak Ada Hasil
> *[<img width="702" height="1600" alt="Screenshot-SearchBar-Nihil" src="https://github.com/user-attachments/assets/80253152-4a83-46a2-95fa-6466eef36b8a" />
]*

### Tampilan contacts
> *[<img width="702" height="1600" alt="Screenshot-Contacts" src="https://github.com/user-attachments/assets/9d3b4eeb-bcd3-469d-867f-bce0694645b8" />
]*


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
👉 "https://snack.expo.dev/@jerryhutabarat/p06-flatlistshop"

---

## Teknologi yang Digunakan

| Teknologi | Versi | Kegunaan |
|-----------|-------|----------|
| React Native | 0.74+ | Framework utama |
| Expo | 51+ | Development environment |
| React Hooks | — | `useState`, `useMemo`, `useCallback` |
| FlatList | built-in | Tampilan grid/list produk |
| SectionList | built-in | Tampilan per kategori |
