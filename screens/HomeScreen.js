import React, { useState, useMemo, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  RefreshControl,
  ScrollView,
  Platform,
  StatusBar,
} from 'react-native';
import products from '../data/products';
import ProductCard from '../components/ProductCard';

const CATEGORIES = ['Semua', 'Pakaian', 'Sepatu', 'Aksesoris', 'Tas'];

const SORTS = [
  { label: 'Default',   value: 'default' },
  { label: 'Harga ↑',  value: 'price_asc' },
  { label: 'Harga ↓',  value: 'price_desc' },
  { label: 'Rating ↓', value: 'rating_desc' },
];

export default function HomeScreen() {
  const [searchQuery, setSearchQuery]           = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [sortBy, setSortBy]                     = useState('default');
  const [isGrid, setIsGrid]                     = useState(false);
  const [refreshing, setRefreshing]             = useState(false);
  const [dataSource, setDataSource]             = useState(products);

  // ── R5 + E1 + E4 — Filter & Sort dengan useMemo ──────────────────────
  const filtered = useMemo(() => {
    let result = [...dataSource];

    // E1: filter kategori
    if (selectedCategory !== 'Semua') {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // R5: search real-time
    const q = searchQuery.trim().toLowerCase();
    if (q) {
      result = result.filter((p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    }

    // E4: sort
    if (sortBy === 'price_asc')   result.sort((a, b) => a.price - b.price);
    if (sortBy === 'price_desc')  result.sort((a, b) => b.price - a.price);
    if (sortBy === 'rating_desc') result.sort((a, b) => b.rating - a.rating);

    return result;
  }, [dataSource, searchQuery, selectedCategory, sortBy]);

  // ── R6: Pull-to-Refresh ───────────────────────────────────────────────
  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setDataSource([...products]);
      setSearchQuery('');
      setSelectedCategory('Semua');
      setSortBy('default');
      setRefreshing(false);
    }, 1200);
  }, []);

  // ── R2 + E2: renderItem pakai ProductCard terpisah ────────────────────
  const renderItem = useCallback(
    ({ item }) => <ProductCard item={item} isGrid={isGrid} />,
    [isGrid]
  );

  // ── R3: keyExtractor pakai id unik (string) ───────────────────────────
  const keyExtractor = useCallback((item) => item.id, []);

  // ── R4: Empty State ───────────────────────────────────────────────────
  const ListEmptyComponent = () => (
    <View style={styles.emptyBox}>
      <Text style={styles.emptyIcon}>🔍</Text>
      <Text style={styles.emptyTitle}>Produk tidak ditemukan</Text>
      <Text style={styles.emptyHint}>
        Coba kata kunci lain atau ubah filter kategori
      </Text>
    </View>
  );

  // ── Header FlatList ───────────────────────────────────────────────────
  const ListHeaderComponent = () => (
    <View>
      {/* R5: Search Bar + clear button */}
      <View style={styles.searchBar}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Cari produk atau kategori..."
          placeholderTextColor="#C0C0C0"
          value={searchQuery}
          onChangeText={setSearchQuery}
          returnKeyType="search"
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity
            onPress={() => setSearchQuery('')}
            activeOpacity={0.7}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <View style={styles.clearBtn}>
              <Text style={styles.clearBtnText}>✕</Text>
            </View>
          </TouchableOpacity>
        )}
      </View>

      {/* Jumlah produk + E2 Toggle + E4 Sort */}
      <View style={styles.controlRow}>
        <Text style={styles.countText}>
          {filtered.length} produk tersedia
        </Text>
        <View style={styles.controlRight}>
          {/* E4: Sort chips */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.sortRow}
          >
            {SORTS.map((s) => {
              const active = sortBy === s.value;
              return (
                <TouchableOpacity
                  key={s.value}
                  style={[styles.sortChip, active && styles.sortChipActive]}
                  onPress={() => setSortBy(s.value)}
                  activeOpacity={0.75}
                >
                  <Text style={[styles.sortChipText, active && styles.sortChipTextActive]}>
                    {s.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          {/* E2: Toggle Grid/List */}
          <TouchableOpacity
            style={styles.toggleBtn}
            onPress={() => setIsGrid((v) => !v)}
            activeOpacity={0.75}
          >
            <Text style={styles.toggleIcon}>{isGrid ? '☰' : '⊞'}</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* E1: Filter Kategori Chips */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoryRow}
      >
        {CATEGORIES.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <TouchableOpacity
              key={cat}
              style={[styles.catChip, active && styles.catChipActive]}
              onPress={() => setSelectedCategory(cat)}
              activeOpacity={0.75}
            >
              <Text style={[styles.catChipText, active && styles.catChipTextActive]}>
                {cat}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* App Header — nama app + jumlah produk */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>🛍️ ShopList</Text>
        <View style={styles.headerBadge}>
          <Text style={styles.headerBadgeText}>{filtered.length} produk</Text>
        </View>
      </View>

      {/* R1: FlatList utama */}
      <FlatList
        data={filtered}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        key={isGrid ? 'GRID' : 'LIST'}       // wajib saat numColumns berubah
        numColumns={isGrid ? 2 : 1}
        columnWrapperStyle={isGrid ? styles.columnWrapper : null}
        ListHeaderComponent={ListHeaderComponent}
        ListEmptyComponent={ListEmptyComponent}
        contentContainerStyle={[
          styles.listContent,
          filtered.length === 0 && styles.listContentEmpty,
        ]}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={['#5B6CF9']}
            tintColor="#5B6CF9"
          />
        }
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F5FF',
  },

  // ── App Header ────────────────────────────────
  header: {
    backgroundColor: '#FFFFFF',
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight ?? 24) + 10 : 54,
    paddingBottom: 14,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 6,
    elevation: 5,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1C1C2E',
    letterSpacing: 0.3,
  },
  headerBadge: {
    backgroundColor: '#EEF0FF',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  headerBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#5B6CF9',
  },

  // ── Search Bar ────────────────────────────────
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.07,
    shadowRadius: 4,
    elevation: 2,
  },
  searchIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#1C1C2E',
    padding: 0,
  },
  clearBtn: {
    backgroundColor: '#EEEEEE',
    borderRadius: 12,
    width: 26,
    height: 26,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 6,
  },
  clearBtnText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#888',
  },

  // ── Control Row (count + sort + toggle) ───────
  controlRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 16,
    marginBottom: 10,
  },
  countText: {
    fontSize: 12,
    color: '#AAAAAA',
    fontWeight: '500',
  },
  controlRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sortRow: {
    alignItems: 'center',
    paddingRight: 4,
  },
  sortChip: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    marginRight: 6,
  },
  sortChipActive: {
    backgroundColor: '#5B6CF9',
    borderColor: '#5B6CF9',
  },
  sortChipText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#888',
  },
  sortChipTextActive: {
    color: '#FFFFFF',
  },
  toggleBtn: {
    backgroundColor: '#5B6CF9',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 7,
    marginLeft: 8,
  },
  toggleIcon: {
    fontSize: 15,
    color: '#FFFFFF',
  },

  // ── Category Filter ───────────────────────────
  categoryRow: {
    paddingHorizontal: 16,
    paddingBottom: 10,
    gap: 8,
  },
  catChip: {
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#E0E0E0',
    marginRight: 8,
  },
  catChipActive: {
    backgroundColor: '#5B6CF9',
    borderColor: '#5B6CF9',
  },
  catChipText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#666',
  },
  catChipTextActive: {
    color: '#FFFFFF',
  },

  // ── FlatList Layout ───────────────────────────
  listContent: {
    paddingBottom: 30,
  },
  listContentEmpty: {
    flexGrow: 1,
  },
  columnWrapper: {
    paddingHorizontal: 10,
  },

  // ── R4: Empty State ───────────────────────────
  emptyBox: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 80,
    paddingHorizontal: 40,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1C1C2E',
    marginBottom: 8,
    textAlign: 'center',
  },
  emptyHint: {
    fontSize: 13,
    color: '#BBBBBB',
    textAlign: 'center',
    lineHeight: 20,
  },
});