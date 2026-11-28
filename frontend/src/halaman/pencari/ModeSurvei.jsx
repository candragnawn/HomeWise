import { useEffect, useMemo, useRef, useState } from "react";
import {
  LuArrowLeft,
  LuArrowRight,
  LuBuilding2,
  LuCheck,
  LuCircleCheckBig,
  LuCircleDashed,
  LuClipboardList,
  LuDroplets,
  LuFileText,
  LuHouse,
  LuLayoutGrid,
  LuLightbulb,
  LuSquareStack,
  LuTriangleAlert,
  LuWarehouse,
  LuX,
  LuZap,
} from "react-icons/lu";
import { Maskot } from "../../komponen/Maskot";
import { PilihJarakFoto, TombolKamera, useUnggahFoto } from "../../komponen/Survei";
import { AreaTeks, GalatMuat, KerangkaHalaman, Lencana, Pemberitahuan, Tombol } from "../../komponen/ui";
import { api, urlBerkas } from "../../lib/api";
import { useData, useJudul } from "../../lib/hooks";
import { useKonfigurasi } from "../../lib/konfigurasi";
import { useNotifikasi } from "../../lib/notifikasi";
import { Tautan, useRouter } from "../../lib/router";

const IKON_BAGIAN = {
  rumah: LuHouse,
  dinding: LuBuilding2,
  atap: LuWarehouse,
  air: LuDroplets,
  lantai: LuSquareStack,
  listrik: LuZap,
  dokumen: LuFileText,
};
const POSE_BAGIAN = {
  eksterior: "mencari",
  struktur: "menganalisis",
  atap: "renovasi",
  basah: "memproses",
  lantai: "menganalisis",
  utilitas: "ide",
  dokumen: "investasi",
};
const JAWABAN_WASPADA = new Set(["Ya", "Pelan / mampet", "Ada tunggakan", "Pernah, lebih dari 1 hari", "Pernah, surut < 1 hari", "Tidak bisa", "Tidak ada"]);

/* ---------------- Titik foto ---------------- */
function KartuArea({ area, foto, onUnggah, onHapus, sedangUnggah, terkunci }) {
  const sudah = foto.length > 0;
  return (
    <article className={`titik-foto ${sudah ? "titik-foto--selesai" : ""}`}>
      <div className="titik-foto__kepala">
        {sudah ? (
          <LuCircleCheckBig className="titik-foto__status titik-foto__status--ok" aria-label="Sudah difoto" />
        ) : (
          <LuCircleDashed className="titik-foto__status" aria-label="Belum difoto" />
        )}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div className="baris" style={{ gap: 8, flexWrap: "wrap" }}>
            <h3>{area.label}</h3>
            {area.wajib ? <Lencana nada={sudah ? "sukses" : undefined}>Wajib</Lencana> : <Lencana nada="netral">Opsional</Lencana>}
          </div>
          <p className="teks-kecil teks-redup">{area.panduan}</p>
        </div>
      </div>
      {sudah && (
        <div className="titik-foto__galeri">
          {foto.map((f) => (
            <div key={f.id} className="titik-foto__thumb">
              <img src={urlBerkas(f.url)} alt={`Foto ${area.label}`} loading="lazy" />
              {!terkunci && (
                <button type="button" onClick={() => onHapus(f)} aria-label="Hapus foto">
                  <LuX />
                </button>
              )}
            </div>
          ))}
        </div>
      )}
      {!terkunci && (
        <TombolKamera
          label={sudah ? "Tambah foto" : "Ambil foto"}
          varian={sudah ? "sekunder" : "utama"}
          memuat={sedangUnggah}
          penuh
          onPilih={(berkas) => onUnggah(berkas, area.kode)}
        />
      )}
    </article>
  );
}

/* ---------------- Cek cepat (pertanyaan) ---------------- */
function CekCepat({ daftar, jawaban, onPilih, terkunci }) {
  if (!daftar.length) return null;
  return (
    <section className="cek-cepat-x" aria-label="Cek cepat">
      <h3 className="cek-cepat-x__judul">
        <LuClipboardList aria-hidden="true" /> Cek cepat di lokasi
      </h3>
      {daftar.map((p) => (
        <fieldset key={p.kode} className={`cek-cepat-x__item ${jawaban[p.kode] ? "cek-cepat-x__item--terjawab" : ""}`} disabled={terkunci}>
          <legend className="tebal teks-kecil">
            {p.label}
            {JAWABAN_WASPADA.has(jawaban[p.kode]) && <LuTriangleAlert className="cek-cepat-x__waspada" aria-label="Perlu perhatian" />}
          </legend>
          <div className="pilihan-chip">
            {p.opsi.map((o) => (
              <label key={o}>
                <input type="radio" name={p.kode} checked={jawaban[p.kode] === o} onChange={() => onPilih(p.kode, o)} />
                <span>{o}</span>
              </label>
            ))}
          </div>
        </fieldset>
      ))}
    </section>
  );
}

/* ---------------- Ringkasan akhir ---------------- */
function Ringkasan({ bagian, kelengkapan, jawaban, pertanyaan, catatan, setCatatan, simpanCatatan, onKe, terkunci }) {
  const wajibBelum = kelengkapan.belum;
  const waspada = pertanyaan.filter((p) => JAWABAN_WASPADA.has(jawaban[p.kode]));
  const terjawab = pertanyaan.filter((p) => jawaban[p.kode]).length;
  return (
    <div className="tumpuk" style={{ gap: 18 }}>
      <div className="ringkasan-survei">
        <Maskot pose={wajibBelum.length ? "menganalisis" : "sukses"} ukuran={120} />
        <div>
          <h2>{wajibBelum.length ? "Hampir selesai!" : "Inspeksi mandiri lengkap 🎉"}</h2>
          <p className="teks-kecil teks-redup">
            {kelengkapan.wajib_terisi}/{kelengkapan.wajib_total} titik foto wajib · {terjawab}/{pertanyaan.length} cek cepat terjawab
          </p>
        </div>
      </div>

      <ul className="ringkasan-survei__bagian">
        {bagian.map((b, i) => {
          const pb = kelengkapan.per_bagian?.[b.kode] || { wajib: 0, terisi: 0, foto: 0 };
          const tanya = pertanyaan.filter((p) => p.bagian === b.kode);
          const dijawab = tanya.filter((p) => jawaban[p.kode]).length;
          const lengkap = pb.terisi >= pb.wajib && dijawab === tanya.length;
          const Ikon = IKON_BAGIAN[b.ikon] || LuLayoutGrid;
          return (
            <li key={b.kode}>
              <button type="button" onClick={() => onKe(i)}>
                <span className={`ringkasan-survei__ikon ${lengkap ? "ringkasan-survei__ikon--ok" : ""}`}>
                  {lengkap ? <LuCheck aria-hidden="true" /> : <Ikon aria-hidden="true" />}
                </span>
                <span style={{ flex: 1, minWidth: 0 }}>
                  <strong className="teks-kecil">{b.label}</strong>
                  <span className="teks-mini teks-redup" style={{ display: "block" }}>
                    {pb.foto} foto{pb.wajib ? ` · ${pb.terisi}/${pb.wajib} wajib` : ""}
                    {tanya.length ? ` · ${dijawab}/${tanya.length} cek` : ""}
                  </span>
                </span>
                <LuArrowRight aria-hidden="true" className="teks-redup" />
              </button>
            </li>
          );
        })}
      </ul>

      {waspada.length > 0 && (
        <Pemberitahuan nada="peringatan" judul={`${waspada.length} temuan perlu perhatian`}>
          <ul style={{ margin: "4px 0 0", paddingLeft: 18 }}>
            {waspada.map((p) => (
              <li key={p.kode} className="teks-kecil">
                {p.label} <strong>{jawaban[p.kode]}</strong>
              </li>
            ))}
          </ul>
        </Pemberitahuan>
      )}
      {wajibBelum.length > 0 && (
        <Pemberitahuan nada="info" judul="Titik foto wajib yang belum ada">
          {wajibBelum.join(", ")}. Anda tetap bisa selesai, tetapi kerusakan di area itu tidak ikut dianalisis.
        </Pemberitahuan>
      )}
      {!terkunci && (
        <AreaTeks
          label="Catatan lain"
          value={catatan}
          onChange={(e) => setCatatan(e.target.value)}
          onBlur={simpanCatatan}
          placeholder="Misal: talang belakang sering meluap, tetangga renovasi, jalan depan sempit."
          maxLength={2000}
        />
      )}
    </div>
  );
}

/* ---------------- Halaman ---------------- */
export default function ModeSurvei({ id }) {
  const { navigasi, query } = useRouter();
  const beriTahu = useNotifikasi();
  const konfigurasi = useKonfigurasi();
  const { area_foto: daftarArea, pertanyaan_survei: pertanyaan, bagian_survei: bagianServer } = konfigurasi;
  const [jarak, setJarak] = useState("sedang");
  const [areaAktif, setAreaAktif] = useState(null);
  const [langkah, setLangkah] = useState(() => Number(query.get("bagian")) || 0);
  const [jawaban, setJawaban] = useState(null);
  const [catatan, setCatatan] = useState("");
  const [statusSimpan, setStatusSimpan] = useState("");
  const atas = useRef(null);
  const { data: detail, setData: setDetail, galat, memuat, muatUlang } = useData(() => api.get(`/properti/${id}`), [id]);
  const { unggah, proses } = useUnggahFoto(`/properti/${id}/foto`, setDetail);
  useJudul("Inspeksi mandiri");

  // Bagian dari server; bila server lama belum punya bagian, kelompokkan semua area dalam satu bagian.
  const bagian = useMemo(() => {
    const ada = bagianServer?.length ? bagianServer : [{ kode: "semua", label: "Semua area", ikon: "rumah", pengantar: "Foto setiap area berikut." }];
    const punyaAreaLain = daftarArea.some((a) => a.bagian === "lainnya");
    return punyaAreaLain ? [...ada, { kode: "lainnya", label: "Temuan lain", ikon: "lantai", pengantar: "Tambahkan kerusakan lain yang Anda temukan." }] : ada;
  }, [bagianServer, daftarArea]);

  useEffect(() => {
    if (detail && jawaban === null) {
      setJawaban(detail.survei.jawaban || {});
      setCatatan(detail.survei.catatan || "");
    }
  }, [detail, jawaban]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    atas.current?.querySelector('[aria-current="step"]')?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }, [langkah, memuat]);

  if (memuat || jawaban === null) {
    return (
      <div className="wadah" style={{ paddingBlock: 24 }}>
        <KerangkaHalaman />
      </div>
    );
  }
  if (galat) return <GalatMuat galat={galat} onCobaLagi={muatUlang} />;
  if (!daftarArea.length) {
    return (
      <div className="wadah" style={{ paddingBlock: 40 }}>
        <Pemberitahuan nada="peringatan" judul="Daftar area survei belum termuat" aksi={<Tombol onClick={konfigurasi.muatUlang}>Muat ulang</Tombol>}>
          Koneksi ke server sedang lambat. Coba muat ulang sebentar lagi.
        </Pemberitahuan>
      </div>
    );
  }

  const { properti, survei, foto } = detail;
  const kelengkapan = survei.kelengkapan;
  const terkunci = detail.tahap.kode === "tervalidasi";
  const totalLangkah = bagian.length + 1; // + ringkasan
  const diRingkasan = langkah >= bagian.length;
  const b = bagian[Math.min(langkah, bagian.length - 1)];
  const areaBagian = b.kode === "semua" ? daftarArea : daftarArea.filter((a) => (a.bagian || "lainnya") === b.kode);
  const tanyaBagian = b.kode === "semua" ? pertanyaan : pertanyaan.filter((p) => p.bagian === b.kode);
  const fotoSurvei = foto.filter((f) => f.sumber !== "iklan");

  const simpanSurvei = async (jawabanBaru, catatanBaru) => {
    setStatusSimpan("Menyimpan…");
    try {
      const hasil = await api.put(`/properti/${properti.id}/survei`, { jawaban: jawabanBaru, catatan: catatanBaru || null });
      setDetail(hasil);
      setStatusSimpan("Tersimpan");
      setTimeout(() => setStatusSimpan(""), 1800);
    } catch (e) {
      setStatusSimpan("");
      beriTahu(e.message, "galat");
    }
  };
  const pilih = (kode, nilai) => {
    const baru = { ...jawaban, [kode]: nilai };
    setJawaban(baru);
    simpanSurvei(baru, catatan);
  };
  const unggahArea = async (berkas, area) => {
    setAreaAktif(area);
    await unggah(berkas, { area, sumber: "survei", jarak });
    setAreaAktif(null);
  };
  const hapus = async (f) => {
    try {
      setDetail(await api.hapus(`/properti/${id}/foto/${f.id}`));
    } catch (e) {
      beriTahu(e.message, "galat");
    }
  };

  const statusBagian = (bg) => {
    const pb = kelengkapan.per_bagian?.[bg.kode];
    const tanya = pertanyaan.filter((p) => p.bagian === bg.kode);
    const dijawab = tanya.filter((p) => jawaban[p.kode]).length;
    const fotoAda = bg.kode === "lainnya" ? fotoSurvei.some((f) => f.area === "lainnya") : (pb?.foto || 0) > 0;
    if (pb && pb.terisi >= pb.wajib && dijawab === tanya.length && (pb.wajib > 0 || fotoAda || tanya.length)) return "selesai";
    if (fotoAda || dijawab > 0) return "sebagian";
    return "kosong";
  };
  const persenTotal = Math.round(((kelengkapan.wajib_terisi + pertanyaan.filter((p) => jawaban[p.kode]).length) / Math.max(1, kelengkapan.wajib_total + pertanyaan.length)) * 100);
  const Ikon = IKON_BAGIAN[b.ikon] || LuLayoutGrid;

  return (
    <div className="survei survei-x">
      <header className="survei__kepala" ref={atas}>
        <div className="wadah survei__kepala-isi">
          <Tautan ke={`/app/properti/${id}?tab=bangunan`} className="survei__kembali" aria-label="Kembali ke detail properti">
            <LuArrowLeft />
          </Tautan>
          <div style={{ flex: 1, minWidth: 0 }}>
            <span className="teks-mini teks-redup">Inspeksi mandiri · {persenTotal}% lengkap</span>
            <h1 className="survei__judul">{properti.nama}</h1>
          </div>
          <span className="teks-mini teks-redup survei-x__simpan" aria-live="polite">
            {statusSimpan}
          </span>
        </div>
        <div className="wadah">
          <div className="survei-x__progres" role="progressbar" aria-valuenow={persenTotal} aria-valuemin={0} aria-valuemax={100}>
            <span style={{ width: `${Math.max(3, persenTotal)}%` }} />
          </div>
          <nav className="survei-x__langkah" aria-label="Bagian inspeksi">
            {bagian.map((bg, i) => {
              const IkonB = IKON_BAGIAN[bg.ikon] || LuLayoutGrid;
              const st = statusBagian(bg);
              return (
                <button key={bg.kode} type="button" data-status={st} aria-current={i === langkah ? "step" : undefined} onClick={() => setLangkah(i)}>
                  <span className="survei-x__ikon">{st === "selesai" ? <LuCheck aria-hidden="true" /> : <IkonB aria-hidden="true" />}</span>
                  <span className="survei-x__label">{bg.label}</span>
                </button>
              );
            })}
            <button type="button" aria-current={diRingkasan ? "step" : undefined} onClick={() => setLangkah(bagian.length)}>
              <span className="survei-x__ikon">
                <LuClipboardList aria-hidden="true" />
              </span>
              <span className="survei-x__label">Ringkasan</span>
            </button>
          </nav>
        </div>
      </header>

      <main className="wadah survei__isi" id="konten" key={langkah}>
        {terkunci && <Pemberitahuan nada="sukses">Temuan properti ini sudah divalidasi analis, jadi foto dan jawaban tidak bisa diubah lagi.</Pemberitahuan>}

        {diRingkasan ? (
          <Ringkasan
            bagian={bagian}
            kelengkapan={kelengkapan}
            jawaban={jawaban}
            pertanyaan={pertanyaan}
            catatan={catatan}
            setCatatan={setCatatan}
            simpanCatatan={() => catatan !== (survei.catatan || "") && simpanSurvei(jawaban, catatan)}
            onKe={setLangkah}
            terkunci={terkunci}
          />
        ) : (
          <>
            <section className="survei-x__pengantar">
              <span className="survei-x__nomor">
                <Ikon aria-hidden="true" /> Bagian {langkah + 1} dari {bagian.length}
              </span>
              <div className="survei-x__pengantar-isi">
                <div>
                  <h2>{b.label}</h2>
                  <p className="teks-kecil teks-redup">{b.pengantar}</p>
                </div>
                <Maskot pose={POSE_BAGIAN[b.kode] || "menyapa"} ukuran={96} />
              </div>
            </section>

            {areaBagian.length > 0 && !terkunci && (
              <details className="survei-x__tips" open={langkah === 0}>
                <summary>
                  <LuLightbulb aria-hidden="true" /> Tips foto & jarak pengambilan
                </summary>
                <p className="teks-kecil teks-redup">
                  Nyalakan lampu atau buka jendela, satu area per foto, dan pilih jarak supaya luas kerusakan dihitung tepat. Foto langsung tersimpan.
                </p>
                <PilihJarakFoto nilai={jarak} onUbah={setJarak} />
              </details>
            )}

            {areaBagian.length > 0 && (
              <section className="survei-x__titik" aria-label="Titik foto">
                {areaBagian.map((area) => (
                  <KartuArea
                    key={area.kode}
                    area={area}
                    foto={fotoSurvei.filter((f) => f.area === area.kode)}
                    onUnggah={unggahArea}
                    onHapus={hapus}
                    sedangUnggah={proses && areaAktif === area.kode}
                    terkunci={terkunci}
                  />
                ))}
              </section>
            )}

            <CekCepat daftar={tanyaBagian} jawaban={jawaban} onPilih={pilih} terkunci={terkunci} />
          </>
        )}
      </main>

      <div className="survei__bawah">
        <div className="wadah survei-x__navigasi">
          <Tombol varian="sekunder" ikon={LuArrowLeft} disabled={langkah === 0} onClick={() => setLangkah((l) => Math.max(0, l - 1))}>
            Kembali
          </Tombol>
          <span className="teks-mini teks-redup survei-x__hitung">
            {fotoSurvei.length} foto · {langkah + 1}/{totalLangkah}
          </span>
          {diRingkasan ? (
            <Tombol ikonKanan={LuArrowRight} onClick={() => navigasi(`/app/properti/${id}?tab=bangunan`)}>
              Selesai & analisis
            </Tombol>
          ) : (
            <Tombol ikonKanan={LuArrowRight} onClick={() => setLangkah((l) => l + 1)}>
              {langkah === bagian.length - 1 ? "Ringkasan" : "Lanjut"}
            </Tombol>
          )}
        </div>
      </div>
    </div>
  );
}
