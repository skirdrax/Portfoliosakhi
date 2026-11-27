# PRD: Optimasi Performa, Bagian Organisasi, Perbaikan Nav & About — sakhiardra.my.id

- **Target Situs:** `https://www.sakhiardra.my.id/`
- **Fokus Utama:** Performa paling ringan, 3 box organisasi dengan popup, perbaikan bug lingkaran di Nav, dan penyesuaian bagian About

---

## 1. Instruksi Wajib Awal (Cek Dulu Sebelum Ubah Banyak Hal)

- Periksa terlebih dahulu struktur folder proyek, komponen/halaman `Education`, bagian `About`, komponen navigasi (`Nav`), sumber pemuatan data yang membuat halaman terasa lambat, serta ukuran file foto/aset yang ada.
- Laporkan temuan utama (titik lambatnya load data, aset besar, dan penyebab bug lingkaran pada `Nav`) sebelum atau saat mengeksekusi perubahan.

---

## 2. Tujuan (Goals)

- Menjadikan pemuatan data dan halaman se-ringan dan secepat mungkin.
- Menambahkan **3 box organisasi** di bagian **About** tepat di bawah **Education**, lengkap dengan **popup** berisi **foto** dan **deskripsi** saat box diklik.
- Memperbaiki **bug lingkaran yang kurang sempurna** pada bagian **Nav**.

---

## 3. Ruang Lingkup & Fitur (MVP)

### A. Optimasi Performa & Peringanan Data/Aset

- Mengurangi beban pemuatan data yang lambat (hindari fetch berulang/tidak perlu, muat data seperlunya, dan cegah re-render berlebih).
- Mengompres/meringankan ukuran foto/gambar agar ringan dengan kualitas tetap layak, serta memakai `loading="lazy"`, `decoding="async"`, dan ukuran/aspect ratio yang jelas.
- Menghindari aset/efek berat yang tidak perlu agar performa tetap ringan.

### B. 3 Box Organisasi di Bagian About (Bawah Education) + Popup

- Menempatkan **3 box organisasi** di dalam bagian **About**, tepat di bawah bagian **Education**, selaras dengan gaya desain yang sudah ada.
- Saat salah satu dari 3 box diklik, muncul **popup/modal** yang menampilkan **foto organisasi** dan **deskripsi** organisasi tersebut, serta bisa ditutup dengan tombol close, klik luar/backdrop, atau tombol Escape.

### C. Perbaikan Bug Lingkaran di Nav

- Memeriksa elemen lingkaran/indikator/ikon/tombol pada `Nav` yang bentuknya kurang sempurna (misalnya gepeng/lonjong karena `aspect ratio` atau `width`/`height` tidak seimbang, `overflow`, padding, atau posisi/border).
- Memperbaikinya agar lingkaran tampil presisi dan proporsional di desktop maupun mobile.

---

## 4. Batasan (Non-Goals / Out of Scope)

- Tidak merombak total identitas visual atau bagian lain yang tidak terkait dengan permintaan di atas.
- Tidak menambahkan fitur baru yang tidak diminta di luar cakupan ini.

---

## 5. Kriteria Penerimaan (Acceptance Criteria)

- [ ] Struktur proyek, `Education`, `About`, `Nav`, sumber lambatnya load data, dan ukuran foto sudah dicek terlebih dahulu.
- [ ] Pemuatan data dan ukuran foto/aset jauh lebih ringan.
- [ ] Terdapat **3 box organisasi** di bagian **About** tepat di bawah **Education**.
- [ ] Klik pada salah satu box memunculkan **popup** berisi **foto** dan **deskripsi** organisasi, lalu bisa ditutup kembali.
- [ ] Bug lingkaran yang kurang sempurna pada `Nav` sudah diperbaiki dan berbentuk lingkaran rapi.
- [ ] Proyek berhasil di-_build_ tanpa error.
