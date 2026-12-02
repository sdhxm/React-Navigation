import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function BookingTiketScreen({
  route,
  navigation,
}: {
  route: any;
  navigation: any;
}) {
  const {
    nama = 'Destinasi Wisata',
    hargaTiket = 'Rp 10.000',
    lokasi = 'Aceh',
  } = route.params || {};

  const [jumlahTiket, setJumlahTiket] = useState<number>(1);
  const [tanggalKunjungan, setTanggalKunjungan] = useState<string>('Sabtu Ini');

  const pilihanTanggal = ['Besok', 'Sabtu Ini', 'Minggu Depan'];

  const handleKonfirmasi = () => {
    Alert.alert(
      'Tiket Tercatat',
      `${jumlahTiket} tiket untuk ${nama} (${tanggalKunjungan}) siap digunakan.`,
      [{ text: 'Selesai', onPress: () => navigation.popToTop() }]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.destName}>{nama}</Text>
        <Text style={styles.destLoc}>{lokasi} • Tarif dasar {hargaTiket}</Text>

        <Text style={styles.sectionLbl}>Pilih Jadwal Kunjungan</Text>
        <View style={styles.slotRow}>
          {pilihanTanggal.map((tgl) => {
            const terpilih = tanggalKunjungan === tgl;
            return (
              <TouchableOpacity
                key={tgl}
                style={[styles.slotBtn, terpilih && styles.slotBtnAktif]}
                onPress={() => setTanggalKunjungan(tgl)}
              >
                <Text style={[styles.slotTxt, terpilih && styles.slotTxtAktif]}>
                  {tgl}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <Text style={styles.sectionLbl}>Jumlah Pengunjung</Text>
        <View style={styles.counterRow}>
          <TouchableOpacity
            style={styles.counterBtn}
            onPress={() => setJumlahTiket((prev) => Math.max(1, prev - 1))}
          >
            <Ionicons name="remove" size={20} color="#0F4C5C" />
          </TouchableOpacity>
          <Text style={styles.counterVal}>{jumlahTiket} Orang</Text>
          <TouchableOpacity
            style={styles.counterBtn}
            onPress={() => setJumlahTiket((prev) => prev + 1)}
          >
            <Ionicons name="add" size={20} color="#0F4C5C" />
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.confirmBtn} onPress={handleKonfirmasi}>
          <Text style={styles.confirmBtnTxt}>Konfirmasi Rencana Kunjungan</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F1F5F9', padding: 16 },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  destName: { fontSize: 20, fontWeight: '800', color: '#0F172A' },
  destLoc: { fontSize: 13, color: '#64748B', marginTop: 4, marginBottom: 18 },
  sectionLbl: { fontSize: 13, fontWeight: '700', color: '#334155', marginBottom: 8 },
  slotRow: { flexDirection: 'row', gap: 8, marginBottom: 18 },
  slotBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
  },
  slotBtnAktif: { backgroundColor: '#0F4C5C' },
  slotTxt: { fontSize: 12, fontWeight: '700', color: '#475569' },
  slotTxtAktif: { color: '#FFFFFF' },
  counterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F8FAFC',
    padding: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 22,
  },
  counterBtn: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: '#E6F4F7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  counterVal: { fontSize: 16, fontWeight: '800', color: '#0F172A' },
  confirmBtn: {
    backgroundColor: '#0F4C5C',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  confirmBtnTxt: { color: '#FFFFFF', fontWeight: '700', fontSize: 14 },
});