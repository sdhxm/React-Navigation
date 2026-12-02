import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { C, WISATA } from './data';

export default function ExploreScreen({ navigation }: { navigation: any }) {
  const urut = [...WISATA].sort((a, b) => b.rating - a.rating);

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 20 }}
      showsVerticalScrollIndicator={false}>
      <Text style={styles.kicker}>PERINGKAT</Text>
      <Text style={styles.heading}>Destinasi dengan{'\n'}rating tertinggi</Text>

      {urut.map((w, i) => (
        <TouchableOpacity key={w.id} activeOpacity={0.85} style={styles.row}
          onPress={() => navigation.navigate('Home', { screen: 'Detail', params: w })}>
          <Text style={[styles.rank, { color: w.aksen }]}>{String(i + 1).padStart(2, '0')}</Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.name} numberOfLines={1}>{w.nama}</Text>
            <Text style={styles.loc}>{w.lokasi}</Text>
          </View>
          <Ionicons name="star" size={14} color={C.gold} />
          <Text style={styles.rating}>{w.rating}</Text>
          <Ionicons name="chevron-forward" size={18} color={C.muted} />
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.bg },
  kicker: { color: C.gold, fontSize: 12, fontWeight: '800', letterSpacing: 3 },
  heading: { color: C.text, fontSize: 30, fontWeight: '800', lineHeight: 36, marginTop: 6, marginBottom: 14 },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: C.line },
  rank: { fontSize: 30, fontWeight: '800', width: 58 },
  name: { color: C.text, fontSize: 16, fontWeight: '700' },
  loc: { color: C.muted, fontSize: 12, marginTop: 2 },
  rating: { color: C.text, fontWeight: '700', marginLeft: 4, marginRight: 8 },
});