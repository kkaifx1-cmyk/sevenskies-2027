# Bugfix Requirements Document

## Introduction

Di halaman Twibbon Studio, pengguna dapat mengisi username teman di bagian "Tag 5 Teman" agar muncul sebagai mention di caption Instagram yang dihasilkan. Namun, mention tersebut tidak pernah muncul di preview maupun salinan caption meskipun pengguna sudah mengisi semua field. Bug ini disebabkan oleh absennya placeholder `@temen1 @temen2 @temen3 @temen4 @temen5` di dalam `captionTemplate` pada `siteConfig.ts` — sehingga logika substitusi di `CaptionPanel.tsx` tidak pernah menemukan string yang akan diganti. Dampaknya: fitur "Tag 5 Teman" sepenuhnya tidak berfungsi bagi seluruh pengguna.

## Bug Analysis

### Current Behavior (Defect)

1.1 WHEN `captionTemplate` di `siteConfig.twibbon.captionTemplate` tidak mengandung string `@temen1 @temen2 @temen3 @temen4 @temen5` THEN `previewText` yang dihasilkan `CaptionPanel` tidak pernah memuat mention teman, meskipun pengguna telah mengisi seluruh input teman

1.2 WHEN pengguna mengisi satu atau lebih field username teman di bagian "Tag 5 Teman" THEN hasil caption yang ditampilkan di textarea preview dan yang disalin ke clipboard tidak mengandung username yang dimasukkan

1.3 WHEN pengguna tidak mengisi field username teman sama sekali THEN caption yang dihasilkan juga tidak mengandung fallback placeholder `@temen1 @temen2 @temen3 @temen4 @temen5`, sehingga ajakan tag teman menghilang sepenuhnya dari caption

### Expected Behavior (Correct)

2.1 WHEN `captionTemplate` mengandung string `@temen1 @temen2 @temen3 @temen4 @temen5` pada posisi kontekstual (setelah kalimat ajakan tag teman, sebelum baris hashtag) THEN logika substitusi di `CaptionPanel` dapat menemukan dan mengganti placeholder tersebut dengan mention yang dimasukkan pengguna

2.2 WHEN pengguna mengisi satu atau lebih field username teman dan caption template memuat placeholder yang tepat THEN `previewText` SHALL menampilkan username tersebut (dengan prefix `@`) di posisi mention dalam caption

2.3 WHEN pengguna tidak mengisi field username teman dan caption template memuat placeholder yang tepat THEN `previewText` SHALL menampilkan fallback `@temen1 @temen2 @temen3 @temen4 @temen5` sebagaimana dihasilkan oleh logika `friendMentions` yang sudah ada

### Unchanged Behavior (Regression Prevention)

3.1 WHEN pengguna mengisi field Nama dan Asal Sekolah THEN sistem SHALL CONTINUE TO menggantikan `[Nama]` dan `[Asal Sekolah]` di caption dengan nilai yang dimasukkan

3.2 WHEN pengguna menekan tombol "Salin Caption" THEN sistem SHALL CONTINUE TO menyalin `previewText` ke clipboard dan menampilkan status "Caption Tersalin!" selama 2 detik

3.3 WHEN browser tidak mendukung Clipboard API THEN sistem SHALL CONTINUE TO menampilkan pesan error fallback yang menginstruksikan pengguna untuk menyalin teks secara manual

3.4 WHEN pengguna mengisi username teman dengan atau tanpa prefix `@` THEN sistem SHALL CONTINUE TO menormalkan input sehingga setiap mention dimulai dengan tepat satu karakter `@`

3.5 WHEN seluruh field dibiarkan kosong THEN sistem SHALL CONTINUE TO menampilkan caption template dengan placeholder `[Nama]`, `[Asal Sekolah]`, dan mention fallback `@temen1`–`@temen5` yang belum disubstitusi
