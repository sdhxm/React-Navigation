import React, { useLayoutEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { C, Wisata } from './data';

export default function DetailScreen({ route, navigation }: { route: any; navigation: any }) {
  const w = (route.params || {}) as Wisata;
  const [saved, setSaved] = useState(false);

  // Tombol aksi di kanan header (headerRight)
  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity onPress={() => setSaved((s) => !s)} style={{ marginRight: 16 }}>
          <Ionicons name={saved ? 'bookmark' : 'bookmark-outline'} size={24} color={C.gold} />
        </TouchableOpacity>
      ),
    });
  }, [navigation, saved]);

  const stat = (icon: any, label: string, value: string) => (
    <View style={styles.stat}>
      <Ionicons name={icon} size={18} color={w.aksen} />
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={[styles.hero, { backgroundColor: w.aksen }]}>
        <Ionicons name={w.ikon} size={220} color={C.ink} style={styles.heroIcon} />
        <View style={styles.tag}>
          <Text style={styles.tagText}>{w.kategori?.toUpperCase()}</Text>
        </View>
        <Text style={styles.title}>{w.nama}</Text>
        <View style={styles.row}>
          <Ionicons name="location" size={15} color={C.ink} />
          <Text style={styles.loc}>{w.lokasi}</Text>
        </View>
      </View>

      <View style={styles.body}>
        <View style={styles.stats}>
          {stat('star', 'Rating', String(w.rating))}
          {stat('ticket', 'Tiket', w.tiket)}
          {stat('time', 'Jam Buka', w.jam)}
        </View>

        <Text style={styles.section}>Tentang Tempat</Text>
        <Text style={styles.desc}>{w.deskripsi}</Text>

        <View style={styles.season}>
          <Ionicons name="calendar" size={18} color={w.aksen} />
          <Text style={styles.seasonText}>Waktu terbaik berkunjung: </Text>
          <Text style={[styles.seasonText, { color: C.text, fontWeight: '700' }]}>{w.musim}</Text>
        </View>

        <Text style={styles.section}>Fasilitas</Text>
        <View style={styles.chips}>
          {(w.fasilitas || []).map((f) => (
            <View key={f} style={styles.chip}>
              <Ionicons name="checkmark-circle" size={14} color={w.aksen} />
              <Text style={styles.chipText}>{f}</Text>
            </View>
          ))}
        </View>

        <TouchableOpacity activeOpacity={0.85}
          style={[styles.primary, { backgroundColor: w.aksen }]}
          onPress={() => navigation.navigate('Review', { nama: w.nama, aksen: w.aksen })}>
          <Ionicons name="create" size={18} color={C.ink} />
          <Text style={styles.primaryText}>Tulis Ulasan</Text>
        </TouchableOpacity>

        <TouchableOpacity activeOpacity={0.85} style={styles.outline}
          onPress={() => navigation.popToTop()}>
          <Text style={styles.outlineText}>Kembali ke Beranda</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.bg },
  row: { flexDirection: 'row', alignItems: 'center' },
  hero: { margin: 20, marginTop: 8, borderRadius: 32, padding: 24, minHeight: 230, justifyContent: 'flex-end', overflow: 'hidden' },
  heroIcon: { position: 'absolute', right: -40, top: -30, opacity: 0.14 },
  tag: { alignSelf: 'flex-start', backgroundColor: C.ink, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, marginBottom: 12 },
  tagText: { color: C.text, fontSize: 10, fontWeight: '800', letterSpacing: 1.5 },
  title: { color: C.ink, fontSize: 30, fontWeight: '800', lineHeight: 34, marginBottom: 8 },
  loc: { color: C.ink, fontSize: 14, fontWeight: '700', marginLeft: 4 },
  body: { paddingHorizontal: 20, paddingBottom: 40 },
  stats: { flexDirection: 'row', gap: 10 },
  stat: { flex: 1, backgroundColor: C.card, borderRadius: 18, padding: 14, borderWidth: 1, borderColor: C.line },
  statValue: { color: C.text, fontSize: 14, fontWeight: '800', marginTop: 8 },
  statLabel: { color: C.muted, fontSize: 11, marginTop: 2 },
  section: { color: C.text, fontSize: 18, fontWeight: '800', marginTop: 26, marginBottom: 10 },
  desc: { color: '#BDB8C2', fontSize: 15, lineHeight: 24 },
  season: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', backgroundColor: C.card, borderRadius: 16, padding: 14, marginTop: 18, borderWidth: 1, borderColor: C.line },
  seasonText: { color: C.muted, fontSize: 13, marginLeft: 6 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { flexDirection: 'row', alignItems: 'center', backgroundColor: C.card, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 14, borderWidth: 1, borderColor: C.line },
  chipText: { color: C.text, fontSize: 13, fontWeight: '600', marginLeft: 6 },
  primary: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 16, borderRadius: 18, marginTop: 30 },
  primaryText: { color: C.ink, fontWeight: '800', fontSize: 15, marginLeft: 8 },
  outline: { alignItems: 'center', paddingVertical: 15, borderRadius: 18, marginTop: 10, borderWidth: 1, borderColor: C.line },
  outlineText: { color: C.text, fontWeight: '700', fontSize: 14 },
});