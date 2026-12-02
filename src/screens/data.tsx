import { Ionicons } from '@expo/vector-icons';
import React from 'react';

export type IconName = React.ComponentProps<typeof Ionicons>['name'];

export interface Wisata {
  id: number;
  nama: string;
  lokasi: string;
  kategori: 'Pantai' | 'Sejarah' | 'Alam';
  rating: number;
  tiket: string;
  jam: string;
  musim: string;
  deskripsi: string;
  aksen: string;
  ikon: IconName;
  fasilitas: string[];
}

export const C = {
  bg: '#111014',
  card: '#1B1A20',
  line: '#2A2830',
  text: '#F5EFE6',
  muted: '#8E8A94',
  gold: '#E9B44C',
  ink: '#111014',
};

export const KATEGORI = ['Semua', 'Pantai', 'Sejarah', 'Alam'] as const;

export const WISATA: Wisata[] = [
  {
    id: 1,
    nama: 'Pantai Lampuuk',
    lokasi: 'Aceh Besar',
    kategori: 'Pantai',
    rating: 4.7,
    tiket: 'Rp 5.000',
    jam: '06.00 - 18.00',
    musim: 'Mei - September',
    deskripsi:
      'Hamparan pasir putih dengan air laut biru jernih dan tebing karang di sisi pantai. ' +
      'Sangat cocok untuk menikmati matahari terbenam, berenang, dan bermain selancar.',
    aksen: '#F2A65A',
    ikon: 'sunny',
    fasilitas: ['Parkir', 'Musala', 'Warung', 'Toilet'],
  },
  {
    id: 2,
    nama: 'Masjid Raya Baiturrahman',
    lokasi: 'Banda Aceh',
    kategori: 'Sejarah',
    rating: 4.9,
    tiket: 'Gratis',
    jam: 'Setiap hari',
    musim: 'Sepanjang tahun',
    deskripsi:
      'Ikon kota Banda Aceh dengan tujuh kubah hitam dan arsitektur megah. ' +
      'Dibangun pada masa Sultan Iskandar Muda dan menjadi saksi sejarah panjang Aceh.',
    aksen: '#E9B44C',
    ikon: 'moon',
    fasilitas: ['Parkir', 'Tempat Wudu', 'Pemandu', 'Toilet'],
  },
  {
    id: 3,
    nama: 'Museum Tsunami Aceh',
    lokasi: 'Banda Aceh',
    kategori: 'Sejarah',
    rating: 4.8,
    tiket: 'Rp 3.000',
    jam: '09.00 - 16.00',
    musim: 'Sepanjang tahun',
    deskripsi:
      'Museum mengenang tsunami 2004 dengan desain arsitektur yang kuat dan penuh makna. ' +
      'Pengunjung dapat menelusuri lorong, ruang doa, dan galeri dokumentasi.',
    aksen: '#6EC1E4',
    ikon: 'water',
    fasilitas: ['Parkir', 'Pemandu', 'Musala', 'Toko Suvenir'],
  },
  {
    id: 4,
    nama: 'Tugu Nol Kilometer',
    lokasi: 'Sabang',
    kategori: 'Sejarah',
    rating: 4.6,
    tiket: 'Gratis',
    jam: 'Setiap hari',
    musim: 'Sepanjang tahun',
    deskripsi:
      'Penanda titik paling barat Indonesia. Berdiri di sini, kamu bisa berfoto ' +
      'dengan latar Samudra Hindia dan mendapatkan sertifikat kunjungan.',
    aksen: '#F28482',
    ikon: 'flag',
    fasilitas: ['Parkir', 'Sertifikat', 'Warung', 'Toilet'],
  },
  {
    id: 5,
    nama: 'Pulau Rubiah, Iboih',
    lokasi: 'Sabang',
    kategori: 'Pantai',
    rating: 4.8,
    tiket: 'Rp 10.000',
    jam: '07.00 - 17.00',
    musim: 'Maret - Oktober',
    deskripsi:
      'Surga snorkeling dan diving dengan terumbu karang yang masih terjaga. ' +
      'Air jernih memperlihatkan ikan warna-warni hanya beberapa meter dari bibir pantai.',
    aksen: '#7FD1B9',
    ikon: 'fish',
    fasilitas: ['Sewa Alat', 'Penginapan', 'Pemandu', 'Warung'],
  },
  {
    id: 6,
    nama: 'Danau Laut Tawar',
    lokasi: 'Takengon, Aceh Tengah',
    kategori: 'Alam',
    rating: 4.7,
    tiket: 'Rp 5.000',
    jam: '06.00 - 18.00',
    musim: 'April - Agustus',
    deskripsi:
      'Danau luas di dataran tinggi Gayo dengan udara sejuk dan pemandangan perbukitan. ' +
      'Nikmati perahu, kuliner ikan depik, dan kebun kopi di sekitarnya.',
    aksen: '#B8A1E3',
    ikon: 'boat',
    fasilitas: ['Sewa Perahu', 'Parkir', 'Penginapan', 'Warung'],
  },
  {
    id: 7,
    nama: 'Taman Nasional Gunung Leuser',
    lokasi: 'Ketambe, Aceh Tenggara',
    kategori: 'Alam',
    rating: 4.8,
    tiket: 'Rp 150.000',
    jam: '08.00 - 16.00',
    musim: 'Juni - September',
    deskripsi:
      'Hutan hujan tropis yang menjadi rumah orangutan Sumatra, harimau, dan gajah. ' +
      'Tersedia jalur trekking dengan pemandu lokal untuk pengalaman ekowisata sejati.',
    aksen: '#9BD770',
    ikon: 'leaf',
    fasilitas: ['Pemandu', 'Homestay', 'Sewa Tenda', 'P3K'],
  },
];