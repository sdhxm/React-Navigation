import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { C } from './data';

export default function ProfileScreen({ navigation }: { navigation: any }) {
  const info = (icon: any, label: string, value: string) => (
    <View style={styles.infoRow}>
      <Ionicons name={icon} size={18} color={C.gold} />
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>TI</Text>
        </View>
        <Text style={styles.name}>Praktikan Mobile</Text>
        <Text style={styles.sub}>Teknologi Informasi - UIN Ar-Raniry</Text>

        <View style={styles.list}>
          {info('book', 'Mata Kuliah', 'Pengembangan Aplikasi Mobile')}
          {info('layers', 'Pertemuan', 'Modul IV')}
          {info('flash', 'Status', 'Aktif Praktikum')}
        </View>

        <TouchableOpacity activeOpacity={0.85} style={styles.btn}
          onPress={() => navigation.navigate('Home')}>
          <Text style={styles.btnText}>Ke Tab Home</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.bg, padding: 20 },
  card: { backgroundColor: C.card, borderRadius: 28, padding: 24, alignItems: 'center', borderWidth: 1, borderColor: C.line },
  avatar: { width: 88, height: 88, borderRadius: 44, backgroundColor: C.gold, alignItems: 'center', justifyContent: 'center', marginBottom: 14 },
  avatarText: { color: C.ink, fontSize: 30, fontWeight: '800' },
  name: { color: C.text, fontSize: 22, fontWeight: '800' },
  sub: { color: C.muted, fontSize: 13, marginTop: 4, marginBottom: 20 },
  list: { width: '100%', borderTopWidth: 1, borderTopColor: C.line, paddingTop: 8, marginBottom: 20 },
  infoRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12 },
  infoLabel: { color: C.muted, fontSize: 13, marginLeft: 10, flex: 1 },
  infoValue: { color: C.text, fontSize: 13, fontWeight: '700' },
  btn: { backgroundColor: C.gold, width: '100%', alignItems: 'center', paddingVertical: 15, borderRadius: 16 },
  btnText: { color: C.ink, fontWeight: '800', fontSize: 15 },
});