TUJUAN = {
    "rumah_tinggal": {
        "label": "Rumah tinggal",
        "deskripsi": "Hunian keluarga: prioritas keamanan bencana, sekolah, dan layanan kesehatan.",
        "bobot": {"keamanan_bencana": 0.30, "pendidikan": 0.20, "kesehatan": 0.20, "aksesibilitas": 0.15, "transportasi": 0.10, "ekonomi": 0.05},
    },
    "investasi_sewa": {
        "label": "Investasi sewa",
        "deskripsi": "Rumah atau kos untuk disewakan: prioritas akses transportasi dan pusat aktivitas.",
        "bobot": {"keamanan_bencana": 0.20, "transportasi": 0.25, "ekonomi": 0.20, "aksesibilitas": 0.15, "pendidikan": 0.10, "kesehatan": 0.10},
    },
    "restoran": {
        "label": "Restoran",
        "deskripsi": "Usaha kuliner: prioritas keramaian ekonomi, akses jalan utama, dan visibilitas.",
        "bobot": {"ekonomi": 0.35, "aksesibilitas": 0.25, "transportasi": 0.15, "keamanan_bencana": 0.15, "kesehatan": 0.05, "pendidikan": 0.05},
    },
    "kafe": {
        "label": "Kafe",
        "deskripsi": "Kafe dan kedai: prioritas kedekatan kampus, sekolah, dan area aktivitas.",
        "bobot": {"ekonomi": 0.30, "pendidikan": 0.20, "aksesibilitas": 0.20, "transportasi": 0.15, "keamanan_bencana": 0.15, "kesehatan": 0.0},
    },
    "kantor": {
        "label": "Kantor",
        "deskripsi": "Kantor operasional: prioritas transportasi umum, akses jalan, dan keamanan.",
        "bobot": {"transportasi": 0.30, "aksesibilitas": 0.25, "keamanan_bencana": 0.20, "ekonomi": 0.15, "kesehatan": 0.10, "pendidikan": 0.0},
    },
    "ruko": {
        "label": "Ruko / toko",
        "deskripsi": "Ruko dagang: prioritas aktivitas ekonomi dan arus kendaraan.",
        "bobot": {"ekonomi": 0.35, "aksesibilitas": 0.30, "transportasi": 0.10, "keamanan_bencana": 0.15, "kesehatan": 0.05, "pendidikan": 0.05},
    },
}

INDIKATOR = {
    "keamanan_bencana": "Keamanan bencana",
    "aksesibilitas": "Aksesibilitas jalan",
    "kesehatan": "Fasilitas kesehatan",
    "pendidikan": "Fasilitas pendidikan",
    "ekonomi": "Aktivitas ekonomi",
    "transportasi": "Transportasi umum",
}

KATEGORI_FASILITAS = {
    "rumah_sakit": {"label": "Rumah sakit", "indikator": "kesehatan", "jarak_ideal": 3000},
    "klinik": {"label": "Klinik / puskesmas", "indikator": "kesehatan", "jarak_ideal": 1500},
    "sekolah": {"label": "Sekolah", "indikator": "pendidikan", "jarak_ideal": 1500},
    "kampus": {"label": "Kampus", "indikator": "pendidikan", "jarak_ideal": 4000},
    "pasar": {"label": "Pasar / pusat belanja", "indikator": "ekonomi", "jarak_ideal": 2000},
    "perkantoran": {"label": "Kawasan perkantoran", "indikator": "ekonomi", "jarak_ideal": 3000},
    "stasiun": {"label": "Stasiun / terminal", "indikator": "transportasi", "jarak_ideal": 3000},
    "halte": {"label": "Halte bus", "indikator": "transportasi", "jarak_ideal": 1200},
}

JENIS_KERUSAKAN = {
    "retak_dinding": "Retak dinding",
    "cat_mengelupas": "Cat mengelupas",
    "noda_lembap": "Noda kelembapan",
    "kerusakan_plafon": "Kerusakan plafon",
    "keramik_rusak": "Keramik rusak",
    "atap_bocor": "Indikasi atap bocor",
}

PENALTI_TINGKAT = {"ringan": 4, "sedang": 9, "berat": 18}

# Perkiraan luas bidang (m²) yang tertangkap dalam satu foto per area survei, sesuai panduan jarak foto.
# Dipakai untuk mengubah piksel kerusakan menjadi m² dan sebagai batas atas volume per foto.
LUAS_BIDANG_FOTO = {
    "fasad": 20.0,
    "dinding_bawah": 3.0,
    "sudut_bukaan": 4.0,
    "plafon_basah": 6.0,
    "kamar_mandi": 6.0,
    "lantai": 6.0,
    "atap_talang": 12.0,
    "jalan_depan": 20.0,
    "saluran_luar": 6.0,
    "dinding_luar": 12.0,
    "kolom_balok": 4.0,
    "plafon_ruang": 9.0,
    "dapur": 6.0,
    "kusen": 3.0,
    "panel_listrik": 1.5,
    "sumber_air_foto": 3.0,
    "lainnya": 8.0,
}

# Lebar jalur bongkar/plester di sepanjang retak (m), per tingkat keparahan.
LEBAR_JALUR_RETAK = {"ringan": 0.15, "sedang": 0.30, "berat": 0.50}

# Survei/inspeksi mandiri dibagi per bagian rumah. Setiap bagian berisi titik foto dan cek cepat.
BAGIAN_SURVEI = [
    {"kode": "eksterior", "label": "Eksterior & lingkungan", "ikon": "rumah",
     "pengantar": "Mulai dari luar: tampak depan, akses jalan, dan saluran air di sekitar rumah."},
    {"kode": "struktur", "label": "Struktur & dinding", "ikon": "dinding",
     "pengantar": "Cari retak, rembesan, dan bekas banjir. Retak miring atau lebar paling penting dicatat."},
    {"kode": "atap", "label": "Atap & plafon", "ikon": "atap",
     "pengantar": "Kebocoran atap paling sering tersembunyi. Lihat plafon di bawah atap dan dekat area basah."},
    {"kode": "basah", "label": "Kamar mandi & dapur", "ikon": "air",
     "pengantar": "Area basah rawan rembes, jamur, dan saluran mampet. Nyalakan keran dan siram kloset."},
    {"kode": "lantai", "label": "Lantai, pintu & jendela", "ikon": "lantai",
     "pengantar": "Ketuk keramik, buka-tutup pintu dan jendela, dan periksa kusen dari rayap."},
    {"kode": "utilitas", "label": "Listrik & air", "ikon": "listrik",
     "pengantar": "Instalasi tersembunyi tapi mahal kalau rusak. Foto panel listrik dan sumber air."},
    {"kode": "dokumen", "label": "Dokumen & legalitas", "ikon": "dokumen",
     "pengantar": "Tanyakan ke penjual atau agen. Jawaban ini masuk ke rekomendasi laporan."},
]

AREA_FOTO = [
    {"kode": "fasad", "bagian": "eksterior", "label": "Tampak depan", "wajib": True,
     "panduan": "Foto dari seberang jalan sampai seluruh bangunan dan atap terlihat."},
    {"kode": "jalan_depan", "bagian": "eksterior", "label": "Jalan & akses depan", "wajib": False,
     "panduan": "Lebar jalan, kondisi aspal/paving, dan apakah mobil bisa masuk."},
    {"kode": "saluran_luar", "bagian": "eksterior", "label": "Got & saluran depan", "wajib": False,
     "panduan": "Got tersumbat atau bekas genangan menandakan risiko banjir lokal."},
    {"kode": "dinding_luar", "bagian": "struktur", "label": "Dinding luar", "wajib": False,
     "panduan": "Dinding samping dan belakang: retak, lumut, atau cat menggelembung."},
    {"kode": "dinding_bawah", "bagian": "struktur", "label": "Dinding bagian bawah", "wajib": True,
     "panduan": "Dekatkan ke 0–100 cm dari lantai. Garis noda atau cat menggelembung bisa jadi bekas banjir."},
    {"kode": "sudut_bukaan", "bagian": "struktur", "label": "Sudut jendela & pintu", "wajib": True,
     "panduan": "Retak miring di sudut kusen bisa menandakan penurunan pondasi."},
    {"kode": "kolom_balok", "bagian": "struktur", "label": "Kolom & balok", "wajib": False,
     "panduan": "Pertemuan kolom dan balok, terutama di teras dan garasi. Cari retak atau besi berkarat."},
    {"kode": "atap_talang", "bagian": "atap", "label": "Atap & talang", "wajib": True,
     "panduan": "Dari luar atau loteng: genteng bergeser, talang berkarat, rembesan."},
    {"kode": "plafon_basah", "bagian": "atap", "label": "Plafon dekat kamar mandi & dapur", "wajib": True,
     "panduan": "Cari noda kuning, plafon melendut, atau jamur."},
    {"kode": "plafon_ruang", "bagian": "atap", "label": "Plafon ruang utama & kamar", "wajib": False,
     "panduan": "Noda melingkar atau retak memanjang di plafon kamar dan ruang tamu."},
    {"kode": "kamar_mandi", "bagian": "basah", "label": "Kamar mandi", "wajib": True,
     "panduan": "Dinding, nat keramik, dan lantai di sekitar kloset serta saluran air."},
    {"kode": "dapur", "bagian": "basah", "label": "Dapur & tempat cuci", "wajib": True,
     "panduan": "Dinding di belakang kompor dan bak cuci, serta bagian bawah kabinet."},
    {"kode": "lantai", "bagian": "lantai", "label": "Lantai", "wajib": True,
     "panduan": "Keramik retak, terangkat, atau berbunyi kopong saat diketuk."},
    {"kode": "kusen", "bagian": "lantai", "label": "Pintu, jendela & kusen", "wajib": False,
     "panduan": "Kusen keropos atau berlubang kecil bisa tanda rayap. Foto dari dekat."},
    {"kode": "panel_listrik", "bagian": "utilitas", "label": "Panel listrik / MCB", "wajib": True,
     "panduan": "Foto meteran PLN dan panel MCB. Kabel terkelupas atau sambungan berantakan perlu dicatat."},
    {"kode": "sumber_air_foto", "bagian": "utilitas", "label": "Sumber air & tandon", "wajib": False,
     "panduan": "Meteran PDAM, pompa, atau tandon. Lihat karat dan kebocoran."},
    {"kode": "lainnya", "bagian": "lainnya", "label": "Area lain", "wajib": False,
     "panduan": "Kerusakan lain yang Anda temukan saat survei."},
]

SUMBER_FOTO = {
    "survei": "Survei pembeli",
    "iklan": "Iklan / penjual",
    "analis": "Analis HomeWise",
}

JARAK_FOTO = [
    {"kode": "dekat", "label": "Dekat (1 m)", "meter": 1.0, "keterangan": "Close-up kerusakan (~1,3 m²)"},
    {"kode": "sedang", "label": "Sedang (3 m)", "meter": 3.0, "keterangan": "Sebagian dinding (~11 m²)"},
    {"kode": "jauh", "label": "Jauh (5 m)", "meter": 5.0, "keterangan": "Satu bidang penuh (~31 m²)"},
]

_YA_TIDAK = ["Tidak", "Ya", "Belum dicek"]

PERTANYAAN_SURVEI = [
    # Eksterior & lingkungan
    {"kode": "riwayat_banjir", "bagian": "eksterior", "label": "Menurut warga atau penjual, pernah banjir?",
     "opsi": ["Tidak pernah", "Pernah, surut < 1 hari", "Pernah, lebih dari 1 hari", "Belum tahu"]},
    {"kode": "akses_mobil", "bagian": "eksterior", "label": "Mobil bisa masuk sampai depan rumah?",
     "opsi": ["Bisa, dua arah", "Bisa, satu mobil", "Tidak bisa"]},
    {"kode": "got_tergenang", "bagian": "eksterior", "label": "Got depan tergenang atau tersumbat?", "opsi": _YA_TIDAK},
    # Struktur
    {"kode": "retak_lebar", "bagian": "struktur", "label": "Ada retak lebih lebar dari 3 mm atau retak miring?", "opsi": _YA_TIDAK},
    {"kode": "bekas_banjir", "bagian": "struktur", "label": "Ada garis noda atau cat menggelembung di dinding bawah?", "opsi": _YA_TIDAK},
    {"kode": "dinding_miring", "bagian": "struktur", "label": "Dinding atau lantai terlihat miring/turun?", "opsi": _YA_TIDAK},
    # Atap
    {"kode": "noda_plafon", "bagian": "atap", "label": "Ada noda bocor atau plafon melendut?", "opsi": _YA_TIDAK},
    {"kode": "talang_rusak", "bagian": "atap", "label": "Talang berkarat, bocor, atau tersumbat?", "opsi": _YA_TIDAK},
    # Area basah
    {"kode": "air_lancar", "bagian": "basah", "label": "Air keran deras dan saluran pembuangan lancar?",
     "opsi": ["Lancar", "Pelan / mampet", "Belum dicek"]},
    {"kode": "bau_jamur", "bagian": "basah", "label": "Tercium bau apek atau ada jamur?", "opsi": _YA_TIDAK},
    # Lantai, pintu, jendela
    {"kode": "lantai_kopong", "bagian": "lantai", "label": "Keramik berbunyi kopong saat diketuk?", "opsi": _YA_TIDAK},
    {"kode": "pintu_macet", "bagian": "lantai", "label": "Pintu atau jendela macet saat dibuka-tutup?", "opsi": _YA_TIDAK},
    {"kode": "tanda_rayap", "bagian": "lantai", "label": "Ada tanda rayap di kusen atau lantai kayu?", "opsi": _YA_TIDAK},
    # Utilitas
    {"kode": "daya_listrik", "bagian": "utilitas", "label": "Daya listrik terpasang",
     "opsi": ["900 VA", "1.300 VA", "2.200 VA", "3.500 VA atau lebih", "Belum tahu"]},
    {"kode": "mcb_turun", "bagian": "utilitas", "label": "MCB sering turun atau kabel terlihat terkelupas?", "opsi": _YA_TIDAK},
    {"kode": "sumber_air", "bagian": "utilitas", "label": "Sumber air bersih",
     "opsi": ["PDAM", "Sumur", "PDAM dan sumur", "Belum tahu"]},
    # Dokumen
    {"kode": "sertifikat", "bagian": "dokumen", "label": "Jenis sertifikat",
     "opsi": ["SHM", "SHGB", "AJB / girik", "Belum tahu"]},
    {"kode": "izin_bangunan", "bagian": "dokumen", "label": "IMB / PBG tersedia?",
     "opsi": ["Ada", "Tidak ada", "Belum tahu"]},
    {"kode": "pbb_lunas", "bagian": "dokumen", "label": "PBB 5 tahun terakhir lunas?", "opsi": ["Lunas", "Ada tunggakan", "Belum tahu"]},
    {"kode": "sengketa", "bagian": "dokumen", "label": "Ada sengketa, sitaan, atau masih diagunkan?", "opsi": ["Tidak", "Ya", "Belum tahu"]},
]

PRIORITAS = {
    "mendesak": {"label": "Mendesak", "keterangan": "Perbaiki sebelum ditempati atau dipakai usaha."},
    "disarankan": {"label": "Disarankan", "keterangan": "Perbaiki dalam 6–12 bulan agar kerusakan tidak meluas."},
    "kosmetik": {"label": "Kosmetik", "keterangan": "Tampilan saja, bisa ditunda sesuai anggaran."},
}

MATRIKS_PRIORITAS = {
    "atap_bocor": {"ringan": "disarankan", "sedang": "mendesak", "berat": "mendesak"},
    "retak_dinding": {"ringan": "kosmetik", "sedang": "disarankan", "berat": "mendesak"},
    "noda_lembap": {"ringan": "kosmetik", "sedang": "disarankan", "berat": "mendesak"},
    "kerusakan_plafon": {"ringan": "kosmetik", "sedang": "disarankan", "berat": "mendesak"},
    "keramik_rusak": {"ringan": "kosmetik", "sedang": "kosmetik", "berat": "disarankan"},
    "cat_mengelupas": {"ringan": "kosmetik", "sedang": "kosmetik", "berat": "disarankan"},
}

ALASAN_PRIORITAS = {
    "atap_bocor": "Air bocor merusak plafon, rangka, dan instalasi listrik.",
    "retak_dinding": "Retak lebar atau memanjang perlu dipastikan tidak terkait pondasi.",
    "noda_lembap": "Lembap terus-menerus memicu jamur dan merusak plester.",
    "kerusakan_plafon": "Plafon rusak berat berisiko runtuh.",
    "keramik_rusak": "Keramik terangkat bisa membuat tersandung.",
    "cat_mengelupas": "Mengganggu tampilan, tidak memengaruhi struktur.",
}

URUTAN_PRIORITAS = ["mendesak", "disarankan", "kosmetik"]


def tentukan_prioritas(jenis, tingkat):
    return MATRIKS_PRIORITAS.get(jenis, {}).get(tingkat, "disarankan")

PAKET = {
    "laporan_tunggal": {
        "nama": "Laporan Lengkap",
        "harga": 49_000,
        "deskripsi": "Analisis bangunan, estimasi renovasi, total investasi, dan PDF untuk 1 properti.",
        "butuh_properti": True,
    },
    "paket_hemat": {
        "nama": "Paket Hemat 5 Laporan",
        "harga": 199_000,
        "deskripsi": "5 kredit laporan lengkap yang bisa dipakai untuk properti mana saja.",
        "butuh_properti": False,
    },
    "paket_komparasi": {
        "nama": "Paket Komparasi 3 Laporan",
        "harga": 119_000,
        "deskripsi": "3 kredit laporan lengkap untuk membandingkan kandidat properti.",
        "butuh_properti": False,
    },
    "inspeksi_profesional": {
        "nama": "Inspeksi Profesional",
        "harga": 750_000,
        "deskripsi": "Analis HomeWise memeriksa langsung dan memvalidasi temuan AI. Termasuk laporan lengkap.",
        "butuh_properti": True,
    },
}

ASUMSI_TRANSAKSI = {
    "tarif_bphtb": 0.05,
    "npoptkp": 80_000_000,
    "tarif_ppat": 0.01,
    "biaya_administrasi": 2_500_000,
    "tarif_kontingensi": 0.10,
}

PROGRAM_KPR_BTN = [
    {
        "kode": "promo_fixed",
        "nama": "Promo Fixed BTN",
        "suku_bunga": 3.75,
        "tenor_maks": 30,
        "dp_min_persen": 10,
        "keterangan": "Bunga promo fixed indikatif untuk pembeli rumah pertama dengan DP ringan.",
    },
    {
        "kode": "platinum",
        "nama": "KPR Platinum BTN",
        "suku_bunga": 5.50,
        "tenor_maks": 25,
        "dp_min_persen": 15,
        "keterangan": "Plafon fleksibel untuk rumah tinggal, rumah kedua, ruko, atau properti komersial.",
    },
    {
        "kode": "btn_gaess",
        "nama": "KPR BTN Gaess (Pembeli Pertama)",
        "suku_bunga": 3.75,
        "tenor_maks": 30,
        "dp_min_persen": 10,
        "keterangan": "Bunga promo fixed 3 tahun untuk milenial & pembeli rumah pertama dengan DP ringan.",
    },
    {
        "kode": "btn_platinum",
        "nama": "KPR BTN Platinum",
        "suku_bunga": 4.75,
        "tenor_maks": 25,
        "dp_min_persen": 15,
        "keterangan": "Plafon fleksibel untuk rumah tinggal, rumah kedua, ruko, atau properti komersial.",
    },
    {
        "kode": "btn_renovasi",
        "nama": "KPR BTN + Top-Up Renovasi",
        "suku_bunga": 5.25,
        "tenor_maks": 20,
        "dp_min_persen": 15,
        "keterangan": "Gabungkan harga pembelian rumah dan estimasi biaya renovasi HomeWise dalam satu cicilan KPR.",
    },
]


def label_kategori_skor(skor):
    if skor >= 80:
        return "Sangat layak"
    if skor >= 65:
        return "Layak"
    if skor >= 50:
        return "Perlu pertimbangan"
    return "Kurang layak"
