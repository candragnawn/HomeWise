import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { api } from "./api";

/* Konfigurasi dari server (tujuan, area foto, pertanyaan survei, paket, dst).
   Dulu: satu kali fetch, dan bila gagal (server bangun dari tidur / jaringan putus) semua dropdown kosong.
   Sekarang: (1) cadangan statis untuk daftar inti, (2) cache localStorage, (3) coba ulang otomatis. */

const KUNCI_CACHE = "hw-konfigurasi-v2";

const TUJUAN_CADANGAN = [
  { kode: "rumah_tinggal", bobot: { keamanan_bencana: 0.3, pendidikan: 0.2, kesehatan: 0.2, aksesibilitas: 0.15, transportasi: 0.1, ekonomi: 0.05 }, label: "Rumah tinggal", deskripsi: "Hunian keluarga: prioritas keamanan bencana, sekolah, dan layanan kesehatan." },
  { kode: "investasi_sewa", bobot: { keamanan_bencana: 0.2, transportasi: 0.25, ekonomi: 0.2, aksesibilitas: 0.15, pendidikan: 0.1, kesehatan: 0.1 }, label: "Investasi sewa", deskripsi: "Rumah atau kos untuk disewakan: prioritas akses transportasi dan pusat aktivitas." },
  { kode: "restoran", bobot: { ekonomi: 0.35, aksesibilitas: 0.25, transportasi: 0.15, keamanan_bencana: 0.15, kesehatan: 0.05, pendidikan: 0.05 }, label: "Restoran", deskripsi: "Usaha kuliner: prioritas keramaian ekonomi, akses jalan utama, dan visibilitas." },
  { kode: "kafe", bobot: { ekonomi: 0.3, pendidikan: 0.2, aksesibilitas: 0.2, transportasi: 0.15, keamanan_bencana: 0.15, kesehatan: 0 }, label: "Kafe", deskripsi: "Kafe dan kedai: prioritas kedekatan kampus, sekolah, dan area aktivitas." },
  { kode: "kantor", bobot: { transportasi: 0.3, aksesibilitas: 0.25, keamanan_bencana: 0.2, ekonomi: 0.15, kesehatan: 0.1, pendidikan: 0 }, label: "Kantor", deskripsi: "Kantor operasional: prioritas transportasi umum, akses jalan, dan keamanan." },
  { kode: "ruko", bobot: { ekonomi: 0.35, aksesibilitas: 0.3, transportasi: 0.1, keamanan_bencana: 0.15, kesehatan: 0.05, pendidikan: 0.05 }, label: "Ruko / toko", deskripsi: "Ruko dagang: prioritas aktivitas ekonomi dan arus kendaraan." },
];

const PAKET_CADANGAN = [
  { kode: "laporan_tunggal", nama: "Laporan Lengkap", harga: 49000 },
  { kode: "paket_hemat", nama: "Paket Hemat 5 Laporan", harga: 199000 },
  { kode: "paket_komparasi", nama: "Paket Komparasi 3 Laporan", harga: 119000 },
  { kode: "inspeksi_profesional", nama: "Inspeksi Profesional", harga: 750000 },
];

const CADANGAN = {
  tujuan: TUJUAN_CADANGAN,
  indikator: {
    keamanan_bencana: "Keamanan bencana",
    kesehatan: "Fasilitas kesehatan",
    pendidikan: "Fasilitas pendidikan",
    aksesibilitas: "Aksesibilitas jalan",
    transportasi: "Transportasi umum",
    ekonomi: "Aktivitas ekonomi",
  },
  kategori_fasilitas: {},
  jenis_kerusakan: {},
  area_foto: [],
  bagian_survei: [],
  jarak_foto: [],
  sumber_foto: {},
  pertanyaan_survei: [],
  prioritas: {},
  paket: PAKET_CADANGAN,
  midtrans: { mode: "simulasi", client_key: "", produksi: false },
};

function bacaCache() {
  try {
    const teks = localStorage.getItem(KUNCI_CACHE);
    return teks ? JSON.parse(teks) : null;
  } catch {
    return null;
  }
}

function lengkapi(data) {
  // Pastikan daftar inti tidak pernah kosong walau server mengirim data parsial.
  return { ...CADANGAN, ...data, tujuan: data?.tujuan?.length ? data.tujuan : TUJUAN_CADANGAN, paket: data?.paket?.length ? data.paket : PAKET_CADANGAN };
}

const KonteksKonfigurasi = createContext({ ...CADANGAN, siap: false, muatUlang: () => {} });

export function PenyediaKonfigurasi({ children }) {
  const [konfigurasi, setKonfigurasi] = useState(() => {
    const cache = bacaCache();
    return cache ? lengkapi(cache) : CADANGAN;
  });
  const [siap, setSiap] = useState(() => !!bacaCache());

  const muat = useCallback(async () => {
    const jeda = [0, 1500, 4000, 9000];
    for (const ms of jeda) {
      if (ms) await new Promise((r) => setTimeout(r, ms));
      try {
        const data = await api.get("/konfigurasi");
        setKonfigurasi(lengkapi(data));
        setSiap(true);
        try {
          localStorage.setItem(KUNCI_CACHE, JSON.stringify(data));
        } catch {
          /* penyimpanan penuh atau diblokir: abaikan */
        }
        return;
      } catch {
        /* coba lagi */
      }
    }
  }, []);

  useEffect(() => {
    muat();
  }, [muat]);

  return <KonteksKonfigurasi.Provider value={{ ...konfigurasi, siap, muatUlang: muat }}>{children}</KonteksKonfigurasi.Provider>;
}

export function useKonfigurasi() {
  return useContext(KonteksKonfigurasi);
}

export function labelTujuan(konfigurasi, kode) {
  return konfigurasi.tujuan.find((t) => t.kode === kode)?.label || kode?.replace(/_/g, " ");
}

export function labelArea(konfigurasi, kode) {
  return konfigurasi.area_foto.find((a) => a.kode === kode)?.label || "Area lain";
}
