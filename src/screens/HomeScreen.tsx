import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { C, WISATA, KATEGORI, Wisata } from './data';

export default function HomeScreen({ navigation }: { navigation: any }) {
  const [filter, setFilter] = useState<string>('Semua');
  const data = filter === 'Semua' ? WISATA : WISATA.filter((w) => w.kategori === filter);
  const hero = WISATA[1];

  const buka = (item: Wisata) => navigation.navigate('Detail', item);

  const Header = (
    <View>
      <Text style={styles.kicker}>JELAJAH ACEH</Text>
      <Text style={styles.heading}>Mau ke mana{'\n'}akhir pekan ini?</Text>

      <TouchableOpacity activeOpacity={0.9} onPress={() => buka(hero)}
        style={[styles.hero, { backgroundColor: hero.aksen }]}>
        <Ionicons name={hero.ikon} size={170} color={C.ink} style={styles.heroIcon} />
        <View style={styles.heroTag}>
          <Text style={styles.heroTagText}>PILIHAN HARI INI</Text>
        </View>
        <View>
          <Text style={styles.heroTitle}>{hero.nama}</Text>
          <View style={styles.row}>
            <Ionicons name="location" size={14} color={C.ink} />
            <Text style={styles.heroSub}>{hero.lokasi}</Text>
            <Ionicons name="star" size={14} color={C.ink} style={{ marginLeft: 12 }} />
            <Text style={styles.heroSub}>{hero.rating}</Text>
          </View>
        </View>
      </TouchableOpacity>

      <View style={styles.chips}>
        {KATEGORI.map((k) => {
          const aktif = k === filter;
          return (
            <TouchableOpacity key={k} onPress={() => setFilter(k)}
              style={[styles.chip, aktif && styles.chipAktif]}>
              <Text style={[styles.chipText, aktif && styles.chipTextAktif]}>{k}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );

  const renderItem = ({ item }: { item: Wisata }) => (
    <TouchableOpacity style={styles.card} activeOpacity={0.85} onPress={() => buka(item)}>
      <View style={[styles.iconBox, { backgroundColor: item.aksen }]}>
        <Ionicons name={item.ikon} size={26} color={C.ink} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={[styles.cat, { color: item.aksen }]}>{item.kategori.toUpperCase()}</Text>
        <Text style={styles.name} numberOfLines={1}>{item.nama}</Text>
        <View style={styles.row}>
          <Ionicons name="location-outline" size={13} color={C.muted} />
          <Text style={styles.loc} numberOfLines={1}>{item.lokasi}</Text>
        </View>
      </View>
      <View style={styles.right}>
        <View style={styles.row}>
          <Ionicons name="star" size={13} color={C.gold} />
          <Text style={styles.rating}>{item.rating}</Text>
        </View>
        <Text style={styles.price}>{item.tiket}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <FlatList
      style={styles.container}
      data={data}
      keyExtractor={(i) => i.id.toString()}
      renderItem={renderItem}
      ListHeaderComponent={Header}
      contentContainerStyle={{ padding: 20, paddingBottom: 32 }}
      showsVerticalScrollIndicator={false}
    />
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.bg },
  row: { flexDirection: 'row', alignItems: 'center' },
  kicker: { color: C.gold, fontSize: 12, fontWeight: '800', letterSpacing: 3 },
  heading: { color: C.text, fontSize: 32, fontWeight: '800', lineHeight: 38, marginTop: 6, marginBottom: 20 },
  hero: { borderRadius: 28, padding: 20, height: 190, justifyContent: 'space-between', overflow: 'hidden' },
  heroIcon: { position: 'absolute', right: -24, bottom: -34, opacity: 0.16 },
  heroTag: { alignSelf: 'flex-start', backgroundColor: C.ink, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
  heroTagText: { color: C.text, fontSize: 10, fontWeight: '800', letterSpacing: 1.5 },
  heroTitle: { color: C.ink, fontSize: 26, fontWeight: '800', marginBottom: 6 },
  heroSub: { color: C.ink, fontSize: 13, fontWeight: '700', marginLeft: 4 },
  chips: { flexDirection: 'row', marginTop: 22, marginBottom: 6 },
  chip: { paddingHorizontal: 16, paddingVertical: 9, borderRadius: 20, borderWidth: 1, borderColor: C.line, marginRight: 8 },
  chipAktif: { backgroundColor: C.text, borderColor: C.text },
  chipText: { color: C.muted, fontWeight: '700', fontSize: 13 },
  chipTextAktif: { color: C.ink },
  card: { flexDirection: 'row', alignItems: 'center', backgroundColor: C.card, borderRadius: 20, padding: 14, marginTop: 12, borderWidth: 1, borderColor: C.line },
  iconBox: { width: 54, height: 54, borderRadius: 16, alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  cat: { fontSize: 10, fontWeight: '800', letterSpacing: 1.5, marginBottom: 2 },
  name: { color: C.text, fontSize: 16, fontWeight: '700', marginBottom: 3 },
  loc: { color: C.muted, fontSize: 12, marginLeft: 3, flexShrink: 1 },
  right: { alignItems: 'flex-end', marginLeft: 8 },
  rating: { color: C.text, fontWeight: '700', fontSize: 13, marginLeft: 3 },
  price: { color: C.muted, fontSize: 11, marginTop: 4 },
});