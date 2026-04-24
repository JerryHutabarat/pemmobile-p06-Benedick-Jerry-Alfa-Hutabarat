import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  Alert,
  StatusBar,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';

import { PRODUCTS } from './data/products';
import ProductCard from './components/ProductCard';
import ContactsScreen from './screens/ContactsScreen';

const ACCENT = '#6366f1';
const ACCENT_LIGHT = '#eef2ff';
const ACCENT_DARK = '#4f46e5';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('products');

  const filteredProducts = useMemo(() => {
    if (!searchQuery.trim()) return PRODUCTS;
    const query = searchQuery.toLowerCase().trim();
    return PRODUCTS.filter(
      (product) =>
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  const handleProductPress = (product) => {
    Alert.alert(product.name, `Harga: Rp ${product.price.toLocaleString('id-ID')}`);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />

      {/* ===== TOP TAB BAR ===== */}
      <View style={styles.tabBar}>
        {/* Kiri: Logo / Brand */}
        <View style={styles.brandRow}>
          <View style={styles.brandDot} />
          <Text style={styles.brandName}>TokoKita</Text>
        </View>

        {/* Kanan: Tab Buttons */}
        <View style={styles.tabButtons}>
          <TouchableOpacity
            style={[styles.tabBtn, activeTab === 'products' && styles.tabBtnActive]}
            onPress={() => setActiveTab('products')}
            activeOpacity={0.8}
          >
            <Text style={styles.tabBtnIcon}>🛍️</Text>
            <Text style={[styles.tabBtnText, activeTab === 'products' && styles.tabBtnTextActive]}>
              Produk
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tabBtn, activeTab === 'contacts' && styles.tabBtnActive]}
            onPress={() => setActiveTab('contacts')}
            activeOpacity={0.8}
          >
            <Text style={styles.tabBtnIcon}>👥</Text>
            <Text style={[styles.tabBtnText, activeTab === 'contacts' && styles.tabBtnTextActive]}>
              Kontak
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* ===== PRODUK TAB ===== */}
      {activeTab === 'products' && (
        <>
          {/* Hero Header */}
          <View style={styles.heroHeader}>
            <View style={styles.heroTextBlock}>
              <Text style={styles.heroGreeting}>Selamat Datang 👋</Text>
              <Text style={styles.heroTitle}>Temukan Produk{'\n'}Terbaik Kamu</Text>
            </View>
            <View style={styles.heroBadge}>
              <Text style={styles.heroBadgeNumber}>{PRODUCTS.length}</Text>
              <Text style={styles.heroBadgeLabel}>Produk</Text>
            </View>
          </View>

          {/* Search Bar */}
          <View style={styles.searchWrapper}>
            <View style={styles.searchBox}>
              <Text style={styles.searchIcon}>🔍</Text>
              <TextInput
                style={styles.searchInput}
                placeholder="Cari produk atau kategori..."
                placeholderTextColor="#c4b5fd"
                value={searchQuery}
                onChangeText={setSearchQuery}
                autoCorrect={false}
              />
              {searchQuery.length > 0 && (
                <TouchableOpacity
                  onPress={() => setSearchQuery('')}
                  style={styles.clearBtn}
                  activeOpacity={0.8}
                >
                  <Text style={styles.clearBtnText}>✕</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>

          {/* Result Info Strip */}
          <View style={styles.resultStrip}>
            <View style={styles.resultDot} />
            <Text style={styles.resultText}>
              {searchQuery
                ? `${filteredProducts.length} hasil untuk "${searchQuery}"`
                : `Menampilkan ${PRODUCTS.length} produk`}
            </Text>
          </View>

          {/* FlatList */}
          <FlatList
            data={filteredProducts}
            renderItem={({ item }) => (
              <ProductCard item={item} onPress={handleProductPress} />
            )}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.listContent}
            ListEmptyComponent={() => (
              <View style={styles.emptyContainer}>
                <View style={styles.emptyIconBox}>
                  <Text style={styles.emptyIcon}>🔍</Text>
                </View>
                <Text style={styles.emptyTitle}>Tidak Ditemukan</Text>
                <Text style={styles.emptyDesc}>
                  Produk <Text style={styles.emptyKeyword}>"{searchQuery}"</Text> tidak ada.{'\n'}
                  Coba kata kunci lain.
                </Text>
                <TouchableOpacity
                  style={styles.emptyResetBtn}
                  onPress={() => setSearchQuery('')}
                  activeOpacity={0.8}
                >
                  <Text style={styles.emptyResetText}>Reset Pencarian</Text>
                </TouchableOpacity>
              </View>
            )}
          />
        </>
      )}

      {/* ===== KONTAK TAB ===== */}
      {activeTab === 'contacts' && <ContactsScreen />}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f3ff',
  },

  // ── Top Tab Bar ─────────────────────────────────────────
  tabBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#ffffff',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#ede9fe',
    shadowColor: '#6366f1',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 4,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  brandDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: ACCENT,
  },
  brandName: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1e1b4b',
    letterSpacing: -0.5,
  },
  tabButtons: {
    flexDirection: 'row',
    gap: 6,
  },
  tabBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 99,
    backgroundColor: '#f5f3ff',
  },
  tabBtnActive: {
    backgroundColor: ACCENT,
  },
  tabBtnIcon: {
    fontSize: 14,
  },
  tabBtnText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#a78bfa',
  },
  tabBtnTextActive: {
    color: '#ffffff',
  },

  // ── Hero Header ─────────────────────────────────────────
  heroHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: ACCENT,
    paddingHorizontal: 22,
    paddingTop: 22,
    paddingBottom: 28,
  },
  heroTextBlock: {
    flex: 1,
  },
  heroGreeting: {
    fontSize: 13,
    color: '#c4b5fd',
    fontWeight: '500',
    marginBottom: 4,
  },
  heroTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#ffffff',
    lineHeight: 30,
    letterSpacing: -0.3,
  },
  heroBadge: {
    backgroundColor: '#4f46e5',
    borderRadius: 16,
    paddingHorizontal: 18,
    paddingVertical: 12,
    alignItems: 'center',
    marginLeft: 16,
  },
  heroBadgeNumber: {
    fontSize: 26,
    fontWeight: '800',
    color: '#ffffff',
  },
  heroBadgeLabel: {
    fontSize: 11,
    color: '#c4b5fd',
    fontWeight: '600',
    marginTop: 2,
  },

  // ── Search Bar ──────────────────────────────────────────
  searchWrapper: {
    backgroundColor: ACCENT,
    paddingHorizontal: 18,
    paddingBottom: 20,
    marginTop: -1,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
    shadowColor: '#4f46e5',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 6,
  },
  searchIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#1e1b4b',
    fontWeight: '500',
  },
  clearBtn: {
    backgroundColor: ACCENT_LIGHT,
    width: 24,
    height: 24,
    borderRadius: 99,
    alignItems: 'center',
    justifyContent: 'center',
  },
  clearBtnText: {
    fontSize: 11,
    color: ACCENT,
    fontWeight: '800',
  },

  // ── Result Strip ────────────────────────────────────────
  resultStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 10,
    gap: 8,
  },
  resultDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: ACCENT,
  },
  resultText: {
    fontSize: 12,
    color: '#7c3aed',
    fontWeight: '600',
  },

  // ── List ────────────────────────────────────────────────
  listContent: {
    paddingBottom: 32,
    paddingTop: 4,
  },

  // ── Empty State ─────────────────────────────────────────
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 60,
    paddingHorizontal: 32,
  },
  emptyIconBox: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: ACCENT_LIGHT,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  emptyIcon: {
    fontSize: 40,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1e1b4b',
    marginBottom: 8,
  },
  emptyDesc: {
    fontSize: 14,
    color: '#7c3aed',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 24,
  },
  emptyKeyword: {
    fontWeight: '700',
    color: ACCENT,
  },
  emptyResetBtn: {
    backgroundColor: ACCENT,
    paddingHorizontal: 28,
    paddingVertical: 12,
    borderRadius: 12,
  },
  emptyResetText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 14,
  },
});