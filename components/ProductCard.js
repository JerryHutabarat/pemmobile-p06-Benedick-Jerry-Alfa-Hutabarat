// components/ProductCard.js
import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';

const ACCENT = '#6366f1';
const ACCENT_LIGHT = '#eef2ff';

const ProductCard = ({ item, onPress }) => {
  const [imgLoading, setImgLoading] = useState(true);
  const [imgError, setImgError] = useState(false);

  const formatPrice = (price) => 'Rp ' + price.toLocaleString('id-ID');

  const renderStars = (rating) => {
    const full = Math.floor(rating);
    return '★'.repeat(full) + '☆'.repeat(5 - full);
  };

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => onPress && onPress(item)}
      activeOpacity={0.82}
    >
      {/* ── Gambar Kecil di Kiri ── */}
      <View style={styles.imageBox}>
        {imgLoading && !imgError && (
          <View style={styles.loaderOverlay}>
            <ActivityIndicator size="small" color={ACCENT} />
          </View>
        )}

        {!imgError ? (
          <Image
            source={{
              uri: item.image,
              headers: { Accept: 'image/*' },
            }}
            style={[styles.image, imgLoading && { opacity: 0 }]}
            resizeMode="cover"
            onLoad={() => setImgLoading(false)}
            onError={() => {
              setImgLoading(false);
              setImgError(true);
            }}
          />
        ) : (
          <View style={styles.imageFallback}>
            <Text style={styles.fallbackEmoji}>🛍️</Text>
          </View>
        )}
      </View>

      {/* ── Info di Kanan ── */}
      <View style={styles.info}>
        {/* Badge Kategori */}
        <View style={styles.categoryBadge}>
          <Text style={styles.categoryText}>{item.category.toUpperCase()}</Text>
        </View>

        {/* Nama Produk */}
        <Text style={styles.name} numberOfLines={2}>{item.name}</Text>

        {/* Rating + Terjual */}
        <View style={styles.ratingRow}>
          <Text style={styles.stars}>{renderStars(item.rating)}</Text>
          <Text style={styles.ratingNum}>{item.rating}</Text>
          <Text style={styles.sold}> · {item.sold.toLocaleString('id-ID')} terjual</Text>
        </View>

        {/* Harga */}
        <Text style={styles.price}>{formatPrice(item.price)}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  // ── Card Horizontal ────────────────────────────────────
  card: {
    flexDirection: 'row',        // ← horizontal layout
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 16,
    marginHorizontal: 16,
    marginVertical: 6,
    padding: 12,
    shadowColor: '#6366f1',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#ede9fe',
  },

  // ── Gambar Kecil ───────────────────────────────────────
  imageBox: {
    width: 85,
    height: 85,
    borderRadius: 12,
    backgroundColor: ACCENT_LIGHT,
    overflow: 'hidden',
    marginRight: 14,
    flexShrink: 0,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  loaderOverlay: {
    position: 'absolute',
    top: 0, left: 0, right: 0, bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: ACCENT_LIGHT,
    zIndex: 1,
  },
  imageFallback: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: ACCENT_LIGHT,
  },
  fallbackEmoji: {
    fontSize: 32,
  },

  // ── Info Kanan ─────────────────────────────────────────
  info: {
    flex: 1,
    justifyContent: 'center',
    gap: 4,
  },
  categoryBadge: {
    alignSelf: 'flex-start',
    backgroundColor: ACCENT_LIGHT,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    marginBottom: 2,
  },
  categoryText: {
    fontSize: 9,
    fontWeight: '800',
    color: ACCENT,
    letterSpacing: 0.8,
  },
  name: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1e1b4b',
    lineHeight: 19,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  stars: {
    fontSize: 11,
    color: '#f59e0b',
    letterSpacing: 0.5,
  },
  ratingNum: {
    fontSize: 11,
    fontWeight: '700',
    color: '#f59e0b',
    marginLeft: 3,
  },
  sold: {
    fontSize: 10,
    color: '#9ca3af',
  },
  price: {
    fontSize: 15,
    fontWeight: '800',
    color: '#e53e3e',
    marginTop: 2,
  },
});

export default ProductCard;