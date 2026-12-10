# Caption Mention Teman — Bugfix Design

## Overview

Fitur "Tag 5 Teman" di halaman Twibbon Studio memungkinkan pengguna memasukkan username teman agar muncul sebagai mention di caption Instagram yang dihasilkan. Bug ini menyebabkan mention tidak pernah muncul di preview maupun salinan caption meskipun semua field sudah diisi.

**Root cause yang sudah diidentifikasi:** String `captionTemplate` di `siteConfig.twibbon.captionTemplate` tidak mengandung placeholder `@temen1 @temen2 @temen3 @temen4 @temen5`. Akibatnya, pemanggilan `.replace("@temen1 @temen2 @temen3 @temen4 @temen5", friendMentions)` di `CaptionPanel.tsx` tidak menemukan string yang akan diganti, sehingga `previewText` tidak pernah memuat mention apapun.

**Strategi perbaikan:** Tambahkan placeholder `@temen1 @temen2 @temen3 @temen4 @temen5` ke dalam `captionTemplate` di `siteConfig.ts` pada posisi yang kontekstual — setelah kalimat ajakan tag teman dan sebelum baris hashtag. Tidak ada perubahan pada file lain.

## Glossary

- **Bug_Condition (C)**: Kondisi yang memicu bug — `captionTemplate` tidak mengandung string `@temen1 @temen2 @temen3 @temen4 @temen5`
- **Property (P)**: Perilaku yang diharapkan — `previewText` yang dihasilkan mengandung mention teman sesuai input pengguna (atau fallback `@temen1`–`@temen5` jika kosong)
- **Preservation**: Perilaku substitusi `[Nama]` dan `[Asal Sekolah]`, salinan clipboard, penanganan error, dan normalisasi prefix `@` yang tidak boleh berubah
- **`captionTemplate`**: String di `siteConfig.twibbon.captionTemplate` dalam `src/config/siteConfig.ts` yang menjadi template caption Instagram
- **`friendMentions`**: Variabel di `CaptionPanel.tsx` yang menghasilkan string mention teman dari input pengguna (dengan fallback `@temen1`–`@temen5` untuk field kosong)
- **`previewText`**: Hasil substitusi `captionTemplate` yang ditampilkan di textarea preview dan disalin ke clipboard

## Bug Details

### Bug Condition

Bug muncul karena `captionTemplate` tidak mengandung placeholder `@temen1 @temen2 @temen3 @temen4 @temen5`. Logika substitusi di `CaptionPanel.tsx` mencari string tersebut secara literal; jika tidak ditemukan, `.replace()` mengembalikan string asli tanpa perubahan, sehingga mention tidak pernah masuk ke caption.

**Formal Specification:**
```
FUNCTION isBugCondition(captionTemplate)
  INPUT: captionTemplate of type string
  OUTPUT: boolean

  RETURN NOT contains(captionTemplate, "@temen1 @temen2 @temen3 @temen4 @temen5")
END FUNCTION
```

### Examples

- **Bug aktif (kondisi saat ini):** `captionTemplate` berakhir dengan `...#sevenskies27 #rohis #lomba #islami #ifbs` tanpa mention placeholder → `previewText` tidak memuat mention, meskipun pengguna mengisi semua 5 field teman
- **Bug aktif — field kosong:** Pengguna tidak mengisi field teman sama sekali → fallback `@temen1 @temen2 @temen3 @temen4 @temen5` juga tidak muncul di caption (kalimat ajakan tag teman menghilang sepenuhnya)
- **Setelah fix:** `captionTemplate` mengandung `@temen1 @temen2 @temen3 @temen4 @temen5` setelah kalimat ajakan → `.replace()` menemukan placeholder dan menggantinya dengan `friendMentions` yang sesuai
- **Edge case — input dengan prefix `@`:** Pengguna memasukkan `@budi` → `friendMentions` menghasilkan `@budi` (normalisasi sudah ada di `CaptionPanel.tsx`, tidak perlu diubah)

## Expected Behavior

### Preservation Requirements

**Unchanged Behaviors:**
- Substitusi `[Nama]` dengan nama yang dimasukkan pengguna harus tetap bekerja persis seperti sebelumnya
- Substitusi `[Asal Sekolah]` dengan sekolah yang dimasukkan pengguna harus tetap bekerja persis seperti sebelumnya
- Tombol "Salin Caption" harus tetap menyalin `previewText` ke clipboard dan menampilkan status "Caption Tersalin!" selama 2 detik
- Penanganan error Clipboard API (browser tidak mendukung atau izin ditolak) harus tetap menampilkan pesan fallback yang sesuai
- Normalisasi prefix `@` pada input teman (dengan atau tanpa `@` tetap menghasilkan tepat satu `@`) harus tetap berfungsi
- Seluruh field yang dibiarkan kosong harus tetap menampilkan caption dengan placeholder `[Nama]`, `[Asal Sekolah]`, dan `@temen1`–`@temen5`

**Scope:**
Semua input yang bukan input field mention teman (substitusi nama, substitusi sekolah, klik tombol salin, penanganan clipboard) tidak terpengaruh oleh perbaikan ini karena perubahan hanya ada di string `captionTemplate` di `siteConfig.ts`.

## Hypothesized Root Cause

Berdasarkan analisis kode, root cause sudah terkonfirmasi (bukan hipotesis):

1. **Placeholder tidak ada di template:** `captionTemplate` di `siteConfig.ts` diakhiri dengan baris hashtag tanpa menyertakan `@temen1 @temen2 @temen3 @temen4 @temen5`. Ini adalah satu-satunya penyebab bug.

2. **Logika substitusi sudah benar:** `CaptionPanel.tsx` sudah mengandung logika `friendMentions` dan `.replace("@temen1 @temen2 @temen3 @temen4 @temen5", friendMentions)` yang tepat — tidak ada bug di sisi komponen.

3. **Tidak ada masalah DOM, event, atau state:** Bug murni adalah data issue — string template tidak lengkap — bukan masalah logika atau rendering.

## Correctness Properties

Property 1: Bug Condition — Mention Teman Muncul di Caption

_For any_ `captionTemplate` yang telah diperbaiki (mengandung placeholder `@temen1 @temen2 @temen3 @temen4 @temen5`) dan input pengguna apa pun di field teman, `previewText` yang dihasilkan `CaptionPanel` SHALL mengandung hasil substitusi `friendMentions` — yaitu username yang dimasukkan pengguna (dengan prefix `@`) atau fallback `@temen1`–`@temen5` untuk field yang kosong — pada posisi mention dalam caption.

**Validates: Requirements 2.1, 2.2, 2.3**

Property 2: Preservation — Perilaku Substitusi dan Clipboard Tidak Berubah

_For any_ input nama, sekolah, dan interaksi clipboard yang tidak melibatkan perubahan `captionTemplate`, perilaku `CaptionPanel` SHALL menghasilkan hasil yang identik antara kode sebelum dan sesudah perbaikan — termasuk substitusi `[Nama]`, substitusi `[Asal Sekolah]`, salinan clipboard, tampilan status "Caption Tersalin!", penanganan error, dan normalisasi prefix `@`.

**Validates: Requirements 3.1, 3.2, 3.3, 3.4, 3.5**

## Fix Implementation

### Changes Required

**File:** `src/config/siteConfig.ts`

**Property:** `siteConfig.twibbon.captionTemplate`

**Specific Changes:**

1. **Tambahkan placeholder mention:** Sisipkan `\n\nTag temanmu untuk ikut bergabung! 🌟\n@temen1 @temen2 @temen3 @temen4 @temen5\n` sebelum baris hashtag di akhir `captionTemplate`.

   **Posisi penyisipan** — setelah baris:
   ```
   SEVEN SKIES 2027\n\n
   ```
   dan sebelum baris:
   ```
   #sevenskies27 #rohis #lomba #islami #ifbs
   ```

   **Hasil akhir segmen yang diubah:**
   ```
   ...SEVEN SKIES 2027\n\nTag temanmu untuk ikut bergabung! 🌟\n@temen1 @temen2 @temen3 @temen4 @temen5\n\n#sevenskies27 #rohis #lomba #islami #ifbs
   ```

2. **Tidak ada perubahan lain:** `CaptionPanel.tsx`, `TwibbonStudio.tsx`, dan file lainnya tidak dimodifikasi.

## Testing Strategy

### Validation Approach

Strategi pengujian mengikuti dua fase: pertama, buktikan bug pada kode yang belum diperbaiki (exploratory), lalu verifikasi fix dan pastikan tidak ada regresi (fix checking + preservation checking).

### Exploratory Bug Condition Checking

**Goal:** Konfirmasi bug pada kode saat ini sebelum menerapkan perbaikan. Pastikan root cause sesuai analisis.

**Test Plan:** Render `CaptionPanel` dengan `captionTemplate` saat ini (tanpa placeholder mention) dan verifikasi bahwa `previewText` tidak mengandung mention meskipun semua field diisi.

**Test Cases:**
1. **Semua field teman diisi:** Input `["budi", "ani", "cici", "dodi", "eka"]` → `previewText` TIDAK mengandung `@budi` (akan gagal pada kode yang sudah diperbaiki, dikonfirmasi pada kode saat ini)
2. **Semua field teman kosong:** Input `["", "", "", "", ""]` → `previewText` TIDAK mengandung `@temen1` (fallback juga tidak muncul)
3. **Sebagian field diisi:** Input `["budi", "", "", "", ""]` → `previewText` TIDAK mengandung `@budi`

**Expected Counterexamples:**
- `previewText` tidak mengandung mention apapun meskipun `friendMentions` dihasilkan dengan benar
- Konfirmasi: `.replace()` tidak menemukan target string karena placeholder tidak ada di template

### Fix Checking

**Goal:** Verifikasi bahwa setelah perbaikan, semua input di field teman menghasilkan mention yang benar di `previewText`.

**Pseudocode:**
```
FOR ALL friendInputs WHERE isBugCondition(captionTemplate_ORIGINAL) = true DO
  captionTemplate_FIXED := addPlaceholder(captionTemplate_ORIGINAL)
  previewText := applySubstitution(captionTemplate_FIXED, friendInputs)
  ASSERT contains(previewText, expectedFriendMentions(friendInputs))
END FOR
```

### Preservation Checking

**Goal:** Verifikasi bahwa substitusi `[Nama]`, `[Asal Sekolah]`, logika clipboard, dan normalisasi `@` tidak berubah setelah perbaikan.

**Pseudocode:**
```
FOR ALL input WHERE NOT isBugCondition(captionTemplate_FIXED) DO
  result_original := applyNonMentionBehavior(captionTemplate_ORIGINAL, input)
  result_fixed    := applyNonMentionBehavior(captionTemplate_FIXED, input)
  ASSERT result_original = result_fixed
END FOR
```

**Testing Approach:** Property-based testing direkomendasikan untuk preservation checking karena:
- Menghasilkan banyak kombinasi nama dan sekolah secara otomatis
- Memastikan tidak ada perubahan perilaku untuk semua variasi input yang tidak terkait mention

**Test Cases:**
1. **Preservation substitusi nama:** Input nama `"Ahmad Fauzi"` → `previewText` mengandung `Ahmad Fauzi` pada posisi `[Nama]` — sama sebelum dan sesudah fix
2. **Preservation substitusi sekolah:** Input sekolah `"SDIT Nurul Fikri"` → `previewText` mengandung `SDIT Nurul Fikri` pada posisi `[Asal Sekolah]` — sama sebelum dan sesudah fix
3. **Preservation normalisasi `@`:** Input `"@budi"` → `friendMentions` menghasilkan `@budi` (bukan `@@budi`); input `"budi"` → menghasilkan `@budi`

### Unit Tests

- Render `CaptionPanel` dengan `captionTemplate` yang sudah diperbaiki dan semua field teman diisi → verifikasi `previewText` mengandung semua mention
- Render dengan semua field teman kosong → verifikasi `previewText` mengandung fallback `@temen1 @temen2 @temen3 @temen4 @temen5`
- Render dengan sebagian field teman diisi → verifikasi campuran username dan fallback yang tepat
- Verifikasi substitusi `[Nama]` dan `[Asal Sekolah]` tetap bekerja dengan template yang sudah diperbaiki

### Property-Based Tests

- Generate nama dan sekolah acak → verifikasi substitusi `[Nama]` dan `[Asal Sekolah]` selalu menghasilkan output yang benar pada template yang sudah diperbaiki
- Generate kombinasi field teman yang diisi/kosong secara acak → verifikasi `previewText` selalu mengandung mention atau fallback yang tepat untuk setiap posisi
- Generate username dengan/tanpa prefix `@` secara acak → verifikasi normalisasi selalu menghasilkan tepat satu `@`

### Integration Tests

- Render `TwibbonStudio` secara penuh, isi semua field termasuk teman, dan verifikasi `previewText` di textarea mengandung mention yang benar
- Verifikasi tombol "Salin Caption" menyalin `previewText` yang sudah mengandung mention ke clipboard
- Verifikasi tampilan status "Caption Tersalin!" muncul selama 2 detik setelah penyalinan berhasil
