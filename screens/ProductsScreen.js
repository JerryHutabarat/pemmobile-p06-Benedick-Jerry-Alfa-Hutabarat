import React, { useState, useMemo, useCallback, useRef } from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  RefreshControl,
  ScrollView,
  StatusBar,
  Animated,
} from 'react-native';
import { products, CATEGORIES } from '../data/products';
import ProductCard from '../components/ProductCard';

const ACCENT = '#5B4FCF';
const ACCENT_LIGHT = '#EEF0FF';

const SORT_OPTIONS = [
  { key: 'default', label: 'Default' },
  { key: 'price_asc', label: 'Harga ↑' },
  { key: 'price_desc', label: 'Harga ↓' },
  { key: 'rating', label: 'Rating ↑' },
];

export default function ProductsScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [isGridView, setIsGridView] = useState(false);
  const [sortKey, setSortKey] = useState('default');
  const [refreshing, setRefreshing] = useState(false);
  const [refreshCount, setRefreshCount] = useState(0);

  const inputRef = useRef(null);

  // ── Filter + Sort (useMemo agar tidak re-compute tiap render) ──
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Filter kategori
    if (selectedCategory !== 'Semua') {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // Filter search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }

    // Sort
    if (sortKey === 'price_asc') result.sort((a, b) => a.price - b.price);
    else if (sortKey === 'price_desc') result.sort((a, b) => b.price - a.price);
    else if (sortKey === 'rating') result.sort((a, b) => b.rating - a.rating);

    return result;
  }, [searchQuery, selectedCategory, sortKey, refreshCount]);

  // ── Pull-to-refresh ──
  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
      setRefreshCount((c) => c + 1);
    }, 1500);
  }, []);

  // ── renderItem ──
  const renderItem = useCallback(
    ({ item }) => <ProductCard item={item} isGrid={isGridView} />,
    [isGridView]
  );

  const keyExtractor = useCallback((item) => item.id, []);

  // ── Empty State ──
  const ListEmpty = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyIcon}>🔍</Text>
      <Text style={styles.emptyTitle}>Produk Tidak Ditemukan</Text>
      <Text style={styles.emptyHint}>
        Coba ubah kata kunci atau pilih kategori lain
      </Text>
      <TouchableOpacity
        style={styles.emptyBtn}
        onPress={() => {
          setSearchQuery('');
          setSelectedCategory('Semua');
        }}
      >
        <Text style={styles.emptyBtnText}>Reset Filter</Text>
      </TouchableOpacity>
    </View>
  );

  // ── Header (search + filter + sort + toggle) ──
  const ListHeader = () => (
    <View>
      {/* Search Bar */}
      <View style={styles.searchWrapper}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          ref={inputRef}
          style={styles.searchInput}
          placeholder="Cari produk atau kategori..."
          placeholderTextColor="#ABABAB"
          value={searchQuery}
          onChangeText={setSearchQuery}
          returnKeyType="search"
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => setSearchQuery('')} style={styles.clearBtn}>
            <Text style={styles.clearText}>✕</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Category Chips */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoryRow}
      >
        {CATEGORIES.map((cat) => (
          <TouchableOpacity
            key={cat}
            style={[
              styles.chip,
              selectedCategory === cat && styles.chipActive,
            ]}
            onPress={() => setSelectedCategory(cat)}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.chipText,
                selectedCategory === cat && styles.chipTextActive,
              ]}
            >
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Sort Buttons */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.sortRow}
      >
        <Text style={styles.sortLabel}>Sort: </Text>
        {SORT_OPTIONS.map((opt) => (
          <TouchableOpacity
            key={opt.key}
            style={[styles.sortBtn, sortKey === opt.key && styles.sortBtnActive]}
            onPress={() => setSortKey(opt.key)}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.sortBtnText,
                sortKey === opt.key && styles.sortBtnTextActive,
              ]}
            >
              {opt.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Count + Toggle */}
      <View style={styles.statsRow}>
        <Text style={styles.countText}>
          {filteredProducts.length} produk tersedia
        </Text>
        <TouchableOpacity
          style={styles.toggleBtn}
          onPress={() => setIsGridView((v) => !v)}
          activeOpacity={0.8}
        >
          <Text style={styles.toggleText}>{isGridView ? '☰ List' : '⊞ Grid'}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      {/* App Header */}
      <View style={styles.appHeader}>
        <Text style={styles.appHeaderEmoji}>🛍️</Text>
        <View>
          <Text style={styles.appTitle}>Toko Kita</Text>
          <Text style={styles.appSubtitle}>Fashion & Aksesoris Terbaik</Text>
        </View>
      </View>

      <FlatList
        data={filteredProducts}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        key={isGridView ? 'grid' : 'list'}
        numColumns={isGridView ? 2 : 1}
        columnWrapperStyle={isGridView ? styles.columnWrapper : null}
        contentContainerStyle={
          filteredProducts.length === 0
            ? styles.emptyContent
            : styles.listContent
        }
        ListHeaderComponent={ListHeader}
        ListEmptyComponent={ListEmpty}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[ACCENT]}
            tintColor={ACCENT}
          />
        }
        showsVerticalScrollIndicator={false}
        removeClippedSubviews={true}
        initialNumToRender={10}
        maxToRenderPerBatch={10}
        windowSize={10}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F6FB',
  },

  // ── App Header ──────────────────────────────────────────
  appHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0EFF8',
    gap: 12,
  },
  appHeaderEmoji: {
    fontSize: 32,
  },
  appTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1A1A2E',
    letterSpacing: -0.3,
  },
  appSubtitle: {
    fontSize: 12,
    color: '#999',
    marginTop: 1,
  },

  // ── Search ─────────────────────────────────────────────
  searchWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 14,
    marginHorizontal: 16,
    marginTop: 14,
    marginBottom: 4,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderWidth: 1.5,
    borderColor: '#E8E7F5',
    shadowColor: '#5B4FCF',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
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
    color: '#1A1A2E',
  },
  clearBtn: {
    padding: 4,
    backgroundColor: '#E8E7F5',
    borderRadius: 99,
    width: 22,
    height: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  clearText: {
    fontSize: 11,
    color: '#5B4FCF',
    fontWeight: '700',
  },

  // ── Category Chips ──────────────────────────────────────
  categoryRow: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 8,
    flexDirection: 'row',
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 99,
    backgroundColor: '#fff',
    borderWidth: 1.5,
    borderColor: '#E8E7F5',
    marginRight: 8,
  },
  chipActive: {
    backgroundColor: ACCENT,
    borderColor: ACCENT,
  },
  chipText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#777',
  },
  chipTextActive: {
    color: '#fff',
    fontWeight: '700',
  },

  // ── Sort Row ────────────────────────────────────────────
  sortRow: {
    paddingHorizontal: 16,
    alignItems: 'center',
    flexDirection: 'row',
    marginBottom: 4,
    gap: 6,
  },
  sortLabel: {
    fontSize: 12,
    color: '#999',
    marginRight: 4,
  },
  sortBtn: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 8,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#E8E7F5',
    marginRight: 6,
  },
  sortBtnActive: {
    backgroundColor: ACCENT_LIGHT,
    borderColor: ACCENT,
  },
  sortBtnText: {
    fontSize: 12,
    color: '#888',
  },
  sortBtnTextActive: {
    color: ACCENT,
    fontWeight: '700',
  },

  // ── Stats Row ───────────────────────────────────────────
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  countText: {
    fontSize: 13,
    color: '#888',
    fontWeight: '500',
  },
  toggleBtn: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    backgroundColor: ACCENT_LIGHT,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#D8D5F5',
  },
  toggleText: {
    fontSize: 13,
    color: ACCENT,
    fontWeight: '700',
  },

  // ── List Content ────────────────────────────────────────
  listContent: {
    paddingBottom: 24,
  },
  emptyContent: {
    flexGrow: 1,
  },
  columnWrapper: {
    paddingHorizontal: 10,
  },

  // ── Empty State ─────────────────────────────────────────
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    paddingHorizontal: 32,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1A2E',
    marginBottom: 8,
    textAlign: 'center',
  },
  emptyHint: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 24,
  },
  emptyBtn: {
    backgroundColor: ACCENT,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
  },
  emptyBtnText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
  },
});