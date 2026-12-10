export interface CompetitionScheduleItem {
  no: string;
  waktu: string;
  kegiatan: string;
}

export interface CompetitionContact {
  name: string;
  phone: string;
  waLink: string;
}

export interface CompetitionCategory {
  id: string;
  name: string;
  category: "Keagamaan" | "Cerdas Cermat" | "Seni Islami";
  type: "Individu" | "Kelompok (3 Orang)";
  jenjangLabel: string;
  scope: "both" | "sd-only" | "smp-only";
  biaya: string;
  biayaDetail: string;
  kuota: string;
  description: string;
  docxUrl: string;
  coverUrl: string;
  tempat: {
    penyisihan: string;
    final: string;
  };
  jadwal: CompetitionScheduleItem[];
  sistemLomba: string[];
  materiOrKriteria: string[];
  hadiah: string[];
  rekening: {
    bank: string;
    nomor: string;
    atasNama: string;
  };
  contacts: CompetitionContact[];
}

export interface JenjangData {
  id: "sd" | "smp";
  title: "SD / MI Sederajat" | "SMP / MTs Sederajat";
  subtitle: string;
  targetAudience: string;
  links: {
    juknis: string;
    pendaftaran: string;
    pengumpulan: string;
  };
  competitions: CompetitionCategory[];
}

export const siteConfig = {
  meta: {
    title: "SEVEN SKIES 2027 — Ajang Prestasi Pelajar Nasional",
    description:
      "Website resmi SEVEN SKIES 2027: Kompetisi LCCI, Kaligrafi, MHQ, Mewarnai, Adzan, dan Dai Muda tingkat Nasional persembahan SMAIT Ihsanul Fikri Mungkid.",
    eventDate: "2027-01-05T08:00:00+07:00",
    organizer: "SMAIT Ihsanul Fikri Islamic Boarding School Mungkid",
    shortOrganizer: "SMAIT Ihsanul Fikri",
  },
  tagline: {
    highlight: "SEVEN SKIES 2027",
    subtitle: "Urgensi Peran Pemuda dalam Hadapi Krisis di Era Global dan Menumbuhkan Integritas",
    description:
      "Ajang unjuk ketangkasan, seni islami, dan hafalan Al-Qur'an bagi generasi muda berprestasi tingkat nasional.",
  },
  contacts: {
    whatsapp: {
      number: "6282220259158",
      displayNumber: "+62 822-2025-9158",
      defaultMessage: "Halo Panitia Seven Skies 2027, saya ingin bertanya seputar pendaftaran lomba...",
    },
    personList: [
      {
        name: "Abdul Aziz Sumanto",
        role: "Contact Person Utama",
        phone: "082220259158",
        displayPhone: "0822-2025-9158",
        waLink: "https://wa.me/6282220259158",
      },
      {
        name: "Faiz Hussain Mubarak",
        role: "Contact Person Lomba",
        phone: "0895429582826",
        displayPhone: "0895-4295-82826",
        waLink: "https://wa.me/62895429582826",
      },
    ],
    rekening: {
      bank: "Bank Jago Syariah",
      nomor: "503036697010",
      nomorFormatted: "5030 3669 7010",
      atasNama: "Haekal Syahri Aufa Shiddiq",
    },
    instagram: {
      official: "officialsevenskies27",
      rohis: "rohis_ifbs",
    },
    twibbonUrl: "https://twb.nz/twibbon-seven-skies-2027-asy2",
  },

  twibbon: {
    captionTemplate: "🌌 THE SKY IS WAITING, ARE YOU READY? 🚀\n\nHalo! Perkenalkan, aku [Nama] dari [Asal Sekolah]. Siap menjadi bagian dari keseruan SEVEN SKIES 2027! 🔥\n\nSaatnya tunjukkan potensi dan jadilah bagian dari perjalanan seru SEVEN SKIES 2027! ✨\n\nBukan sekadar ajang perlombaan, SEVEN SKIES 2027 hadir sebagai wadah bagi generasi muda untuk mengembangkan potensi, mengasah kemampuan, menambah pengalaman, serta membangun keberanian dan integritas diri. 💫\n\nMulai dari berbagai kompetisi menarik, workshop inspiratif, hingga seminar yang penuh wawasan. Ada banyak kesempatan untuk belajar, berkarya, berkompetisi, dan bertemu dengan teman-teman hebat dari berbagai daerah! 🔥\n\nJangan lewatkan kesempatan ini! Persiapkan dirimu, ajak teman-temanmu, dan ambil bagian dalam keseruan SEVEN SKIES 2027. Siapa tahu, inilah waktunya kamu menunjukkan kemampuan terbaikmu! 🏆\n\n📅 3–5 Januari 2027\n\n📍 SMA Ihsanul Fikri Mungkid\n\nPantau informasi dan update selengkapnya melalui:\n\n📲 Instagram: @officialsevenskies27\n\n👥 Ayo Ikut Ramaikan!\n\n@temen1 @temen2 @temen3 @temen4 @temen5\n\nSEVEN SKIES 2027\n\n#sevenskies27 #rohis #lomba #islami #ifbs",
  },
  jenjang: {
    sd: {
      id: "sd",
      title: "SD / MI Sederajat",
      subtitle: "Kategori Pelajar Tingkat Dasar",
      targetAudience: "Siswa-siswi aktif SD/MI atau sederajat tingkat Nasional",
      links: {
        juknis: "https://drive.google.com/drive/folders/1j0EditmE5MGPg5mEkQrLRTq4_AcGqd3P",
        pendaftaran: "https://docs.google.com/forms/d/e/1FAIpQLSfkLfjdZ5HJ2DZWT4ZAq2uJCandNlPl4hUkmLYxsVRVmYyylg/viewform?usp=header",
        pengumpulan: "https://forms.gle/Cfc6J1uet6fKeugT6",
      },
      competitions: [
        {
          id: "sd-lcci",
          name: "LCCI (Lomba Cerdas Cermat Islami)",
          category: "Cerdas Cermat",
          type: "Kelompok (3 Orang)",
          jenjangLabel: "SD/MI & SMP/MTs",
          scope: "both",
          biaya: "Rp 15.000",
          biayaDetail: "Rp 15.000 / kelompok (3 orang)",
          kuota: "Tidak terbatas",
          description:
            "Adu tangkas dan wawasan keislaman, sejarah peradaban Islam (SKI), Al-Qur'an & Tajwid, serta dasar fiqih ibadah dalam format tim 3 orang.",
          docxUrl: "/juknis/juknis-lcci-sd.docx",
          coverUrl: "/juknis/cover-lcci-sd.jpg",
          tempat: {
            penyisihan: "Kompleks PPIT Ihsanul Fikri Mungkid (Offline)",
            final: "Kompleks PPIT Ihsanul Fikri Mungkid (Offline)",
          },
          jadwal: [
            { no: "1", waktu: "20 Nov – 10 Des 2026", kegiatan: "Pendaftaran Gelombang 1" },
            { no: "2", waktu: "15 Des – 30 Des 2026", kegiatan: "Pendaftaran Gelombang 2" },
            { no: "3", waktu: "Senin, 4 Jan 2027 (07.00 - 08.45)", kegiatan: "Babak Penyisihan (Kahoot! 40 Soal)" },
            { no: "4", waktu: "Senin, 4 Jan 2027 (08.45 - 09.30)", kegiatan: "Pengumuman 3 Kelompok Finalis" },
            { no: "5", waktu: "Senin, 4 Jan 2027 (09.30 - 11.45)", kegiatan: "Babak Grand Final (Soal Wajib & Rebutan)" },
            { no: "6", waktu: "Senin, 4 Jan 2027 (11.45 - selesai)", kegiatan: "Pengumuman Juara & Penyerahan Hadiah" },
          ],
          sistemLomba: [
            "Babak Penyisihan: Kahoot! berisi 40 soal pilihan ganda (Benar: +4, Salah: -1, Kosong: 0). Waktu pengumpulan sebagai tie-breaker.",
            "3 kelompok nilai akumulasi tertinggi berhak melaju ke Babak Grand Final.",
            "Grand Final Babak 1: Soal Wajib (10 soal per kelompok, benar +100, lemparan kelompok lain +50 jika benar).",
            "Grand Final Babak 2: Soal Rebutan (15 soal dengan sistem bel cepat tanggap, benar +100, salah -50).",
          ],
          materiOrKriteria: [
            "Al-Qur'an & Tajwid (Nun Mati/Tanwin, Mim Mati, Hukum Mad, Waqaf Ibtida')",
            "Sejarah Kebudayaan Islam (SKI) & Khulafaur Rasyidin",
            "Fiqih Ibadah Dasar (Thaharah, Shalat, Puasa, Zakat)",
            "Akidah Akhlak & Rukun Iman / Islam",
          ],
          hadiah: [
            "Juara 1: Trophy + Uang Pembinaan + Sertifikat Resmi",
            "Juara 2: Trophy + Uang Pembinaan + Sertifikat Resmi",
            "Juara 3: Trophy + Uang Pembinaan + Sertifikat Resmi",
            "Seluruh Peserta: E-Sertifikat Tingkat Nasional Seven Skies 2027",
          ],
          rekening: {
            bank: "Bank Jago Syariah",
            nomor: "5030 3669 7010",
            atasNama: "Haekal Syahri Aufa Shiddiq",
          },
          contacts: [
            { name: "Abdul Aziz Sumanto", phone: "082220259158", waLink: "https://wa.me/6282220259158" },
            { name: "Faiz Hussain Mubarak", phone: "0895429582826", waLink: "https://wa.me/62895429582826" },
          ],
        },
        {
          id: "sd-mhq",
          name: "MHQ (Musabaqah Hifdzil Qur'an)",
          category: "Keagamaan",
          type: "Individu",
          jenjangLabel: "SD/MI & SMP/MTs",
          scope: "both",
          biaya: "Rp 15.000",
          biayaDetail: "Rp 15.000 / orang",
          kuota: "Tidak terbatas",
          description:
            "Musabaqah hafalan Al-Qur'an Juz 30 (Surat An-Naba' s.d. An-Nas) dengan penilaian kelancaran tahfidz, hukum tajwid, tartil, dan fashahah.",
          docxUrl: "/juknis/juknis-mhq-sd.docx",
          coverUrl: "/juknis/cover-mhq-sd.jpg",
          tempat: {
            penyisihan: "Kompleks PP Ihsanul Fikri Mungkid (Offline)",
            final: "Kompleks PP Ihsanul Fikri Mungkid (Offline)",
          },
          jadwal: [
            { no: "1", waktu: "20 Nov - 30 Des 2026", kegiatan: "Pendaftaran Peserta" },
            { no: "2", waktu: "Senin, 4 Jan 2027", kegiatan: "Pelaksanaan Ujian MHQ Offline di PP Ihsanul Fikri" },
            { no: "3", waktu: "Senin, 4 Jan 2027", kegiatan: "Pengumuman Juara & Penyerahan Trophy" },
          ],
          sistemLomba: [
            "Ujian hafalan tatap muka langsung di hadapan dewan juri ahli tahfidz Al-Qur'an.",
            "Peserta membacakan maqra' wajib dan menjawab sambung ayat / tebak nama surat yang dibacakan juri.",
            "Sistem ketukan/bel dewan juri: tanda mulai, peringatan salah pertama, dan selesai.",
          ],
          materiOrKriteria: [
            "Materi Hafalan: Al-Qur'an Juz 30 (Surat An-Naba' s.d. An-Nas)",
            "Tahfidz / Kelancaran Hafalan (Mura'at al-ayat, sabq lisan, tawaqquf)",
            "Tajwid (Makharijul huruf, shifatul huruf, ahkamul mad & waqaf)",
            "Fashahah, Keindahan Irama Tilawah & Adab",
          ],
          hadiah: [
            "Juara 1: Trophy + Uang Pembinaan + Sertifikat Resmi",
            "Juara 2: Trophy + Uang Pembinaan + Sertifikat Resmi",
            "Juara 3: Trophy + Uang Pembinaan + Sertifikat Resmi",
            "Seluruh Peserta: E-Sertifikat Tingkat Nasional Seven Skies 2027",
          ],
          rekening: {
            bank: "Bank Jago Syariah",
            nomor: "5030 3669 7010",
            atasNama: "Haekal Syahri Aufa Shiddiq",
          },
          contacts: [
            { name: "Abdul Aziz Sumanto", phone: "082220259158", waLink: "https://wa.me/6282220259158" },
            { name: "Faiz Hussain Mubarak", phone: "0895429582826", waLink: "https://wa.me/62895429582826" },
          ],
        },
        {
          id: "sd-adzan",
          name: "Adzan",
          category: "Keagamaan",
          type: "Individu",
          jenjangLabel: "SD/MI & SMP/MTs",
          scope: "both",
          biaya: "Rp 15.000",
          biayaDetail: "Rp 15.000 / orang",
          kuota: "Tidak terbatas",
          description:
            "Lomba lantunan adzan dengan suara lantang dan merdu, kejelasan makhraj huruf, kaidah lagu (maqam), dan penghayatan khusyuk.",
          docxUrl: "/juknis/juknis-adzan-sd.docx",
          coverUrl: "/juknis/cover-adzan-sd.jpg",
          tempat: {
            penyisihan: "Online (Pengunggahan Rekaman Video)",
            final: "Kompleks PP Ihsanul Fikri Mungkid (Offline)",
          },
          jadwal: [
            { no: "1", waktu: "20 Nov - 10 Des 2026", kegiatan: "Pendaftaran Peserta" },
            { no: "2", waktu: "11 Des – 28 Des 2026", kegiatan: "Pengumpulan Karya Video Babak Penyisihan" },
            { no: "3", waktu: "30 Des 2026", kegiatan: "Pengumuman Finalis Lolos Grand Final" },
            { no: "4", waktu: "Senin, 4 Jan 2027", kegiatan: "Babak Grand Final Adzan Offline di PP Ihsanul Fikri" },
            { no: "5", waktu: "Senin, 4 Jan 2027", kegiatan: "Pengumuman Juara & Penyerahan Hadiah" },
          ],
          sistemLomba: [
            "Babak Penyisihan daring: peserta merekam lantunan adzan tanpa editan penambah suara, busana muslim rapi.",
            "Finalis terpilih wajib hadir langsung melantunkan adzan di panggung Grand Final Seven Skies 2027.",
            "Penilaian dilakukan langsung oleh dewan juri ahli qiraah dan adzan.",
          ],
          materiOrKriteria: [
            "Makharijul Huruf & Tajwid (40%)",
            "Irama / Lagu & Kemerduan Suara (35%)",
            "Penghayatan, Kerapian Busana & Adab Muadzin (25%)",
          ],
          hadiah: [
            "Juara 1: Trophy + Uang Pembinaan + Sertifikat Resmi",
            "Juara 2: Trophy + Uang Pembinaan + Sertifikat Resmi",
            "Juara 3: Trophy + Uang Pembinaan + Sertifikat Resmi",
            "Seluruh Peserta: E-Sertifikat Tingkat Nasional Seven Skies 2027",
          ],
          rekening: {
            bank: "Bank Jago Syariah",
            nomor: "5030 3669 7010",
            atasNama: "Haekal Syahri Aufa Shiddiq",
          },
          contacts: [
            { name: "Abdul Aziz Sumanto", phone: "082220259158", waLink: "https://wa.me/6282220259158" },
            { name: "Rasyid", phone: "085141638235", waLink: "https://wa.me/6285141638235" },
          ],
        },
        {
          id: "sd-dai-muda",
          name: "Dai Muda",
          category: "Keagamaan",
          type: "Individu",
          jenjangLabel: "SD/MI & SMP/MTs",
          scope: "both",
          biaya: "Rp 15.000",
          biayaDetail: "Rp 15.000 / orang",
          kuota: "Tidak terbatas",
          description:
            "Lomba syiar dakwah dan ceramah agama Islam dengan retorika memikat, penguasaan dalil Al-Qur'an/Hadits, dan keteladanan akhlak pemuda.",
          docxUrl: "/juknis/juknis-dai-muda-sd.docx",
          coverUrl: "/juknis/cover-dai-muda-sd.jpg",
          tempat: {
            penyisihan: "Online (Pengunggahan Video Ceramah)",
            final: "Kompleks PPIT Ihsanul Fikri Mungkid (Offline)",
          },
          jadwal: [
            { no: "1", waktu: "20 Nov - 10 Des 2026", kegiatan: "Pendaftaran Peserta" },
            { no: "2", waktu: "11 Des – 28 Des 2026", kegiatan: "Pengumpulan Karya Video Babak Penyisihan" },
            { no: "3", waktu: "30 Des 2026", kegiatan: "Pengumuman Finalis Lolos Grand Final" },
            { no: "4", waktu: "Senin, 4 Jan 2027", kegiatan: "Babak Grand Final Offline di PPIT Ihsanul Fikri" },
            { no: "5", waktu: "Senin, 4 Jan 2027", kegiatan: "Pengumuman Juara & Penyerahan Hadiah" },
          ],
          sistemLomba: [
            "Babak Penyisihan daring: peserta merekam ceramah dakwah durasi 5-7 menit dengan dalil shahih dan busana rapi.",
            "Tema: Menyesuaikan tema Seven Skies 2027 seputar urgensi peran pemuda, integritas, dan akhlak mulia.",
            "Finalis terpilih tampil langsung menyampaikan ceramah di hadapan dewan juri di panggung Grand Final.",
          ],
          materiOrKriteria: [
            "Penguasaan Materi, Sistematika Pembahasan & Dalil (40%)",
            "Retorika, Artikulasi Vokal & Gaya Bertutur (35%)",
            "Gestur, Ekspresi Wajah, Kerapian Busana & Adab (25%)",
          ],
          hadiah: [
            "Juara 1: Trophy + Uang Pembinaan + Sertifikat Resmi",
            "Juara 2: Trophy + Uang Pembinaan + Sertifikat Resmi",
            "Juara 3: Trophy + Uang Pembinaan + Sertifikat Resmi",
            "Seluruh Peserta: E-Sertifikat Tingkat Nasional Seven Skies 2027",
          ],
          rekening: {
            bank: "Bank Jago Syariah",
            nomor: "5030 3669 7010",
            atasNama: "Haekal Syahri Aufa Shiddiq",
          },
          contacts: [
            { name: "Abdul Aziz Sumanto", phone: "082220259158", waLink: "https://wa.me/6282220259158" },
            { name: "Faiz Hussain Mubarak", phone: "0895429582826", waLink: "https://wa.me/62895429582826" },
          ],
        },
        {
          id: "sd-mewarnai",
          name: "Mewarnai",
          category: "Seni Islami",
          type: "Individu",
          jenjangLabel: "Khusus SD/MI Sederajat",
          scope: "sd-only",
          biaya: "Rp 15.000",
          biayaDetail: "Rp 15.000 / orang",
          kuota: "Tidak terbatas",
          description:
            "Kreativitas paduan warna dan imajinasi visual bertemakan keindahan masjid dan nilai-nilai akhlak budi pekerti Islam pada media kertas A3.",
          docxUrl: "/juknis/juknis-mewarnai-sd.docx",
          coverUrl: "/juknis/cover-mewarnai-sd.jpg",
          tempat: {
            penyisihan: "Online (Pengunggahan Foto/Scan Karya Asli A3)",
            final: "Kompleks PPIT Ihsanul Fikri Mungkid (Offline)",
          },
          jadwal: [
            { no: "1", waktu: "20 Nov - 10 Des 2026", kegiatan: "Pendaftaran Peserta" },
            { no: "2", waktu: "11 Des – 28 Des 2026", kegiatan: "Pengumpulan Karya Babak Penyisihan (Foto/Scan A3)" },
            { no: "3", waktu: "30 Des 2026", kegiatan: "Pengumuman Finalis Lolos Grand Final" },
            { no: "4", waktu: "Senin, 4 Jan 2027", kegiatan: "Babak Grand Final Mewarnai di PPIT Ihsanul Fikri" },
            { no: "5", waktu: "Senin, 4 Jan 2027", kegiatan: "Pengumuman Juara & Penyerahan Trophy" },
          ],
          sistemLomba: [
            "Babak Penyisihan daring: peserta mengunduh sketsa panitia, mewarnai di kertas A3 (krayon/pensil warna), lalu mengunggah hasil foto/scan.",
            "Grand Final offline: finalis mewarnai langsung di lokasi lomba dengan durasi waktu yang ditetapkan panitia.",
            "Karya merupakan hasil orisinal peserta tanpa bantuan orang lain.",
          ],
          materiOrKriteria: [
            "Harmonisasi & Komposisi Warna (35%)",
            "Kerapian, Gradasi & Kebersihan Karya (30%)",
            "Kreativitas, Tekstur & Daya Tarik Estetika (35%)",
          ],
          hadiah: [
            "Juara 1: Trophy + Uang Pembinaan + Sertifikat Resmi",
            "Juara 2: Trophy + Uang Pembinaan + Sertifikat Resmi",
            "Juara 3: Trophy + Uang Pembinaan + Sertifikat Resmi",
            "Seluruh Peserta: E-Sertifikat Tingkat Nasional Seven Skies 2027",
          ],
          rekening: {
            bank: "Bank Jago Syariah",
            nomor: "5030 3669 7010",
            atasNama: "Haekal Syahri Aufa Shiddiq",
          },
          contacts: [
            { name: "Abdul Aziz Sumanto", phone: "082220259158", waLink: "https://wa.me/6282220259158" },
            { name: "Faiz Hussain Mubarak", phone: "0895429582826", waLink: "https://wa.me/62895429582826" },
          ],
        },
      ],
    } as JenjangData,
    smp: {
      id: "smp",
      title: "SMP / MTs Sederajat",
      subtitle: "Kategori Pelajar Tingkat Menengah",
      targetAudience: "Siswa-siswi aktif SMP/MTs atau sederajat tingkat Nasional",
      links: {
        juknis: "https://drive.google.com/drive/folders/1sH2wJ3L_tIrUsejFX_FHGun--azltXey?usp=drive_link",
        pendaftaran: "https://docs.google.com/forms/d/e/1FAIpQLSfkLfjdZ5HJ2DZWT4ZAq2uJCandNlPl4hUkmLYxsVRVmYyylg/viewform?usp=header",
        pengumpulan: "https://forms.gle/tQ68V9KGx3AfNBNU7",
      },
      competitions: [
        {
          id: "smp-lcci",
          name: "LCCI (Lomba Cerdas Cermat Islami)",
          category: "Cerdas Cermat",
          type: "Kelompok (3 Orang)",
          jenjangLabel: "SD/MI & SMP/MTs",
          scope: "both",
          biaya: "Rp 15.000",
          biayaDetail: "Rp 15.000 / kelompok (3 orang)",
          kuota: "Tidak terbatas",
          description:
            "Kompetisi ketangkasan wawasan peradaban Islam global, hukum syariat, hadits arba'in, qawaid fiqhiyyah, dan ketangkasan tim 3 orang.",
          docxUrl: "/juknis/juknis-lcci-smp.docx",
          coverUrl: "/juknis/cover-lcci-smp.jpg",
          tempat: {
            penyisihan: "Kompleks PP Ihsanul Fikri Mungkid (Offline)",
            final: "Kompleks PP Ihsanul Fikri Mungkid (Offline)",
          },
          jadwal: [
            { no: "1", waktu: "20 Nov – 30 Des 2026", kegiatan: "Pendaftaran Peserta Tim LCCI" },
            { no: "2", waktu: "Selasa, 5 Jan 2027 (07.00 - 08.45)", kegiatan: "Babak Penyisihan (Kahoot! 40 Soal)" },
            { no: "3", waktu: "Selasa, 5 Jan 2027 (08.45 - 09.30)", kegiatan: "Pengumuman 3 Kelompok Finalis" },
            { no: "4", waktu: "Selasa, 5 Jan 2027 (09.30 - 11.45)", kegiatan: "Babak Grand Final (Soal Wajib & Rebutan)" },
            { no: "5", waktu: "Selasa, 5 Jan 2027 (11.45 - selesai)", kegiatan: "Pengumuman Juara & Penyerahan Hadiah" },
          ],
          sistemLomba: [
            "Babak Penyisihan: Kahoot! berisi 40 soal pilihan ganda di lokasi lomba (Benar: +4, Salah: -1, Kosong: 0).",
            "3 kelompok terbaik dengan skor tertinggi berhak melaju ke Babak Grand Final.",
            "Grand Final Babak 1: Soal Wajib (10 soal per kelompok, benar +100, lemparan kelompok lain +50 jika benar).",
            "Grand Final Babak 2: Soal Rebutan (15 soal dengan sistem tombol bel cepat tanggap, benar +100, salah -50).",
          ],
          materiOrKriteria: [
            "Tarikh Islam, Daulah Islamiyah & Peradaban Dunia",
            "Al-Qur'an, Tajwid Lanjutan & Ulumul Qur'an",
            "Fiqih Ibadah & Muamalah Tingkat Menengah",
            "Hadits Arba'in Nawawiyah & Akidah Akhlak",
          ],
          hadiah: [
            "Juara 1: Trophy + Uang Pembinaan + Sertifikat Resmi",
            "Juara 2: Trophy + Uang Pembinaan + Sertifikat Resmi",
            "Juara 3: Trophy + Uang Pembinaan + Sertifikat Resmi",
            "Seluruh Peserta: E-Sertifikat Tingkat Nasional Seven Skies 2027",
          ],
          rekening: {
            bank: "Bank Jago Syariah",
            nomor: "5030 3669 7010",
            atasNama: "Haekal Syahri Aufa Shiddiq",
          },
          contacts: [
            { name: "Abdul Aziz Sumanto", phone: "082220259158", waLink: "https://wa.me/6282220259158" },
            { name: "Faiz Hussain Mubarak", phone: "0895429582826", waLink: "https://wa.me/62895429582826" },
          ],
        },
        {
          id: "smp-mhq",
          name: "MHQ (Musabaqah Hifdzil Qur'an)",
          category: "Keagamaan",
          type: "Individu",
          jenjangLabel: "SD/MI & SMP/MTs",
          scope: "both",
          biaya: "Rp 15.000",
          biayaDetail: "Rp 15.000 / orang",
          kuota: "Tidak terbatas",
          description:
            "Musabaqah hafalan Al-Qur'an Juz 29 dan Juz 30 (Al-Mulk s.d. An-Nas) dengan tartil tilawah, hukum mad, waqaf ibtida', dan fashahah yang fasih.",
          docxUrl: "/juknis/juknis-mhq-smp.docx",
          coverUrl: "/juknis/cover-mhq-smp.jpg",
          tempat: {
            penyisihan: "Kompleks PP Ihsanul Fikri Mungkid (Offline)",
            final: "Kompleks PP Ihsanul Fikri Mungkid (Offline)",
          },
          jadwal: [
            { no: "1", waktu: "20 Nov - 30 Des 2026", kegiatan: "Pendaftaran Peserta" },
            { no: "2", waktu: "Senin, 4 Jan 2027", kegiatan: "Pelaksanaan Ujian MHQ Offline di PP Ihsanul Fikri" },
            { no: "3", waktu: "Senin, 4 Jan 2027", kegiatan: "Pengumuman Juara & Penyerahan Trophy" },
          ],
          sistemLomba: [
            "Ujian hafalan tatap muka langsung di hadapan dewan asatidz pembina tahfidz.",
            "Peserta membacakan maqra' wajib dan menjawab sambung ayat / tebak nama surat dari Juz 29 & 30.",
            "Sistem ketukan/bel dewan juri sebagai isyarat mulai, peringatan salah pertama, dan pergantian soal.",
          ],
          materiOrKriteria: [
            "Materi Hafalan: Al-Qur'an Juz 29 dan Juz 30 (Al-Mulk s.d. An-Nas)",
            "Tahfidz / Kelancaran Hafalan (Tanpa ragu, tawaqquf, ketepatan ayat)",
            "Kaidah Tajwid (Makharijul huruf, shifatul huruf, ahkamul mad & waqaf)",
            "Fashahah, Keindahan Irama & Adab Pembacaan Al-Qur'an",
          ],
          hadiah: [
            "Juara 1: Trophy + Uang Pembinaan + Sertifikat Resmi",
            "Juara 2: Trophy + Uang Pembinaan + Sertifikat Resmi",
            "Juara 3: Trophy + Uang Pembinaan + Sertifikat Resmi",
            "Seluruh Peserta: E-Sertifikat Tingkat Nasional Seven Skies 2027",
          ],
          rekening: {
            bank: "Bank Jago Syariah",
            nomor: "5030 3669 7010",
            atasNama: "Haekal Syahri Aufa Shiddiq",
          },
          contacts: [
            { name: "Abdul Aziz Sumanto", phone: "082220259158", waLink: "https://wa.me/6282220259158" },
            { name: "Faiz Hussain Mubarak", phone: "0895429582826", waLink: "https://wa.me/62895429582826" },
          ],
        },
        {
          id: "smp-adzan",
          name: "Adzan",
          category: "Keagamaan",
          type: "Individu",
          jenjangLabel: "SD/MI & SMP/MTs",
          scope: "both",
          biaya: "Rp 15.000",
          biayaDetail: "Rp 15.000 / orang",
          kuota: "Tidak terbatas",
          description:
            "Lantunan panggilan shalat dengan cengkok suara indah, artikulasi makharijul huruf yang fasih, dan adab muadzin yang sempurna.",
          docxUrl: "/juknis/juknis-adzan-smp.docx",
          coverUrl: "/juknis/cover-adzan-smp.jpg",
          tempat: {
            penyisihan: "Online (Pengunggahan Video Rekaman)",
            final: "Kompleks PP Ihsanul Fikri Mungkid (Offline)",
          },
          jadwal: [
            { no: "1", waktu: "20 Nov - 10 Des 2026", kegiatan: "Pendaftaran Peserta" },
            { no: "2", waktu: "11 Des – 28 Des 2026", kegiatan: "Pengumpulan Karya Video Babak Penyisihan" },
            { no: "3", waktu: "30 Des 2026", kegiatan: "Pengumuman Finalis Lolos Grand Final" },
            { no: "4", waktu: "Selasa, 5 Jan 2027", kegiatan: "Babak Grand Final Adzan Offline di PP Ihsanul Fikri" },
            { no: "5", waktu: "Selasa, 5 Jan 2027", kegiatan: "Pengumuman Juara & Penyerahan Hadiah" },
          ],
          sistemLomba: [
            "Babak Penyisihan daring: peserta mengunggah rekaman video adzan tanpa editan audio dan efek penambah suara.",
            "Finalis terpilih melantunkan adzan secara langsung di hadapan dewan juri babak Grand Final.",
            "Penilaian dilakukan langsung oleh dewan juri ahli lagu dan qiraah.",
          ],
          materiOrKriteria: [
            "Makharijul Huruf, Fashahah & Kaidah Tajwid (40%)",
            "Irama / Maqam Adzan & Kualitas Vokal (35%)",
            "Penghayatan Khusyuk, Kerapian Busana & Adab (25%)",
          ],
          hadiah: [
            "Juara 1: Trophy + Uang Pembinaan + Sertifikat Resmi",
            "Juara 2: Trophy + Uang Pembinaan + Sertifikat Resmi",
            "Juara 3: Trophy + Uang Pembinaan + Sertifikat Resmi",
            "Seluruh Peserta: E-Sertifikat Tingkat Nasional Seven Skies 2027",
          ],
          rekening: {
            bank: "Bank Jago Syariah",
            nomor: "5030 3669 7010",
            atasNama: "Haekal Syahri Aufa Shiddiq",
          },
          contacts: [
            { name: "Abdul Aziz Sumanto", phone: "082220259158", waLink: "https://wa.me/6282220259158" },
            { name: "Faiz Hussain Mubarak", phone: "0895429582826", waLink: "https://wa.me/62895429582826" },
          ],
        },
        {
          id: "smp-dai-muda",
          name: "Dai Muda",
          category: "Keagamaan",
          type: "Individu",
          jenjangLabel: "SD/MI & SMP/MTs",
          scope: "both",
          biaya: "Rp 15.000",
          biayaDetail: "Rp 15.000 / orang",
          kuota: "Tidak terbatas",
          description:
            "Kompetisi pidato dan ceramah dakwah Islam bernas, mengupas urgensi peran pemuda dalam menghadapi krisis global dan menjaga integritas.",
          docxUrl: "/juknis/juknis-dai-muda-smp.docx",
          coverUrl: "/juknis/cover-dai-muda-smp.jpg",
          tempat: {
            penyisihan: "Online (Pengunggahan Video Ceramah)",
            final: "Kompleks PP Ihsanul Fikri Mungkid (Offline)",
          },
          jadwal: [
            { no: "1", waktu: "20 Nov - 10 Des 2026", kegiatan: "Pendaftaran Peserta" },
            { no: "2", waktu: "11 Des – 28 Des 2026", kegiatan: "Pengumpulan Karya Video Babak Penyisihan" },
            { no: "3", waktu: "30 Des 2026", kegiatan: "Pengumuman Finalis Lolos Grand Final" },
            { no: "4", waktu: "Selasa, 5 Jan 2027", kegiatan: "Babak Grand Final Pidato Offline di PP Ihsanul Fikri" },
            { no: "5", waktu: "Selasa, 5 Jan 2027", kegiatan: "Pengumuman Juara & Penyerahan Hadiah" },
          ],
          sistemLomba: [
            "Babak Penyisihan daring: peserta mengirimkan video ceramah durasi 5-7 menit dengan dalil Al-Qur'an/Hadits.",
            "Tema pidato diselaraskan dengan tema Seven Skies 2027 seputar urgensi peran pemuda dan integritas di era modern.",
            "Finalis terpilih tampil berpidato langsung di panggung Grand Final di hadapan dewan juri.",
          ],
          materiOrKriteria: [
            "Kesesuaian Tema, Bobot Materi & Kesahihan Dalil (40%)",
            "Retorika, Artikulasi Vokal & Gaya Komunikasi (35%)",
            "Ketepatan Waktu, Gestur Tubuh & Adab Islami (25%)",
          ],
          hadiah: [
            "Juara 1: Trophy + Uang Pembinaan + Sertifikat Resmi",
            "Juara 2: Trophy + Uang Pembinaan + Sertifikat Resmi",
            "Juara 3: Trophy + Uang Pembinaan + Sertifikat Resmi",
            "Seluruh Peserta: E-Sertifikat Tingkat Nasional Seven Skies 2027",
          ],
          rekening: {
            bank: "Bank Jago Syariah",
            nomor: "5030 3669 7010",
            atasNama: "Haekal Syahri Aufa Shiddiq",
          },
          contacts: [
            { name: "Abdul Aziz Sumanto", phone: "082220259158", waLink: "https://wa.me/6282220259158" },
            { name: "Faiz Hussain Mubarak", phone: "0895429582826", waLink: "https://wa.me/62895429582826" },
          ],
        },
        {
          id: "smp-kaligrafi",
          name: "Kaligrafi",
          category: "Seni Islami",
          type: "Individu",
          jenjangLabel: "Khusus SMP/MTs Sederajat",
          scope: "smp-only",
          biaya: "Rp 20.000",
          biayaDetail: "Rp 20.000 / orang",
          kuota: "Tidak terbatas",
          description:
            "Karya seni kaligrafi Arab (Hiasan Mushaf / Khat Naskhi) pada media kertas A3 dengan standar kaidah khat resmi dan keindahan ornamen islami.",
          docxUrl: "/juknis/juknis-kaligrafi-smp.docx",
          coverUrl: "/juknis/cover-kaligrafi-smp.jpg",
          tempat: {
            penyisihan: "Online (Pengunggahan Foto/Scan Karya Asli A3)",
            final: "Kompleks PPIT Ihsanul Fikri Mungkid (Offline)",
          },
          jadwal: [
            { no: "1", waktu: "20 Nov - 10 Des 2026", kegiatan: "Pendaftaran Peserta" },
            { no: "2", waktu: "11 Des – 28 Des 2026", kegiatan: "Pengumpulan Karya Babak Penyisihan (Foto/Scan A3)" },
            { no: "3", waktu: "30 Des 2026", kegiatan: "Pengumuman Finalis Lolos Grand Final" },
            { no: "4", waktu: "Selasa, 5 Jan 2027", kegiatan: "Babak Grand Final Menulis Kaligrafi di Lokasi PPIT" },
            { no: "5", waktu: "Selasa, 5 Jan 2027", kegiatan: "Pengumuman Juara & Penyerahan Hadiah" },
          ],
          sistemLomba: [
            "Babak Penyisihan daring: karya dibuat di atas kertas A3 sesuai ayat ketentuan, lalu difoto/scan resolusi tinggi dan diunggah.",
            "Finalis terpilih wajib hadir membuat karya kaligrafi secara langsung di lokasi lomba pada 5 Januari 2027.",
            "Penilaian dilakukan langsung oleh dewan kaligrafer pakar seni khat Islam.",
          ],
          materiOrKriteria: [
            "Kaidah Khat Naskhi / Ketepatan Bentuk Huruf (40%)",
            "Keindahan Hiasan Ornamen Mushaf & Komposisi Warna (35%)",
            "Kerapian, Kebersihan & Kesempurnaan Akhir Karya (25%)",
          ],
          hadiah: [
            "Juara 1: Trophy + Uang Pembinaan + Sertifikat Resmi",
            "Juara 2: Trophy + Uang Pembinaan + Sertifikat Resmi",
            "Juara 3: Trophy + Uang Pembinaan + Sertifikat Resmi",
            "Seluruh Peserta: E-Sertifikat Tingkat Nasional Seven Skies 2027",
          ],
          rekening: {
            bank: "Bank Jago Syariah",
            nomor: "5030 3669 7010",
            atasNama: "Haekal Syahri Aufa Shiddiq",
          },
          contacts: [
            { name: "Abdul Aziz Sumanto", phone: "082220259158", waLink: "https://wa.me/6282220259158" },
            { name: "Faiz Hussain Mubarak", phone: "0895429582826", waLink: "https://wa.me/62895429582826" },
          ],
        },
      ],
    } as JenjangData,
  },
  faqs: [
    {
      q: "Berapa biaya pendaftaran masing-masing lomba?",
      a: "Biaya pendaftaran adalah Rp 15.000 per cabang lomba (LCCI per kelompok 3 orang, MHQ, Mewarnai, Adzan, dan Dai Muda per orang), kecuali cabang Kaligrafi yaitu Rp 20.000 per orang.",
    },
    {
      q: "Ke mana rekening pembayaran pendaftaran lomba ditransfer?",
      a: "Seluruh pembayaran resmi ditransfer ke rekening: Bank Jago Syariah Rek. 5030 3669 7010 a.n. Haekal Syahri Aufa Shiddiq. Bukti transfer diunggah saat mengisi formulir pendaftaran.",
    },
    {
      q: "Apa saja pembagian cabang lomba berdasarkan jenjang pendidikan?",
      a: "Terdapat 6 cabang lomba: LCCI, MHQ, Adzan, dan Dai Muda tersedia untuk jenjang SD/MI dan SMP/MTs. Mewarnai khusus untuk jenjang SD/MI Sederajat, dan Kaligrafi khusus untuk jenjang SMP/MTs Sederajat.",
    },
    {
      q: "Bagaimana cara mengunduh Petunjuk Teknis (Juknis) tiap lomba?",
      a: "Anda dapat langsung mengunduh berkas Juknis resmi (.docx) pada masing-masing kartu lomba di website ini, atau membuka folder Google Drive resmi yang telah disediakan pada tombol 'Unduh Juknis'.",
    },
    {
      q: "Apakah peserta boleh mengikuti lebih dari satu cabang lomba?",
      a: "Pada babak penyisihan online, peserta diperbolehkan mendaftar lebih dari satu lomba. Namun pada babak Grand Final offline (4-5 Januari 2027), peserta hanya diperkenankan mengikuti satu cabang perlombaan.",
    },
    {
      q: "Bagaimana alur pendaftaran Seven Skies 2027?",
      a: "Cukup 4 langkah: 1) Unduh dan pelajari Juknis lomba, 2) Transfer biaya ke Bank Jago Syariah, 3) Isi Formulir Registrasi Online & upload bukti pembayaran, 4) Ikuti tahapan lomba (Penyisihan Online / Ujian Offline) sesuai jadwal.",
    },
    {
      q: "Siapa narahubung resmi panitia jika ada kendala pendaftaran?",
      a: "Anda dapat menghubungi Contact Person resmi: Abdul Aziz Sumanto (082220259158), Faiz Hussain Mubarak (0895429582826), atau Rasyid (085141638235 - khusus Adzan SD), serta DM Instagram @officialsevenskies27.",
    },
  ],
};
