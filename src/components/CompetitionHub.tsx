"use client";

import { useState } from "react";
import { siteConfig, JenjangData, CompetitionCategory } from "@/config/siteConfig";
import GlowButton from "@/components/ui/GlowButton";
import {
  FileText,
  UserPlus,
  UploadCloud,
  ExternalLink,
  Copy,
  Check,
  Search,
  Users,
  User,
  GraduationCap,
  Info,
  X,
  Award,
  Calendar,
  MapPin,
  CreditCard,
  PhoneCall,
  Download,
  Sparkles,
  Layers,
  ChevronRight,
  ShieldCheck,
} from "lucide-react";

export default function CompetitionHub() {
  const [activeJenjang, setActiveJenjang] = useState<"sd" | "smp">("sd");
  const [selectedCategory, setSelectedCategory] = useState<string>("Semua");
  const [searchQuery, setSearchQuery] = useState("");
  const [copiedLink, setCopiedLink] = useState<string | null>(null);
  const [activeModalCompetition, setActiveModalCompetition] = useState<CompetitionCategory | null>(null);
  const [modalTab, setModalTab] = useState<"ketentuan" | "jadwal" | "penilaian" | "hadiah">("ketentuan");
  const [copiedRekening, setCopiedRekening] = useState(false);

  const currentData: JenjangData = siteConfig.jenjang[activeJenjang];

  const categories = ["Semua", "Keagamaan", "Cerdas Cermat", "Seni Islami"];

  const filteredCompetitions = currentData.competitions.filter((comp) => {
    const matchesCategory = selectedCategory === "Semua" || comp.category === selectedCategory;
    const matchesSearch =
      comp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      comp.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      comp.jenjangLabel.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedLink(id);
    setTimeout(() => setCopiedLink(null), 2000);
  };

  const handleCopyRekening = (rekNumber: string) => {
    navigator.clipboard.writeText(rekNumber.replace(/\s+/g, ""));
    setCopiedRekening(true);
    setTimeout(() => setCopiedRekening(false), 2000);
  };

  return (
    <section id="lomba" className="py-24 px-4 sm:px-6 lg:px-8 relative scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-royalBlue-850 border border-skyGlow-400/40 text-skyGlow-300 text-xs font-bold mb-3 shadow-sm">
            <GraduationCap className="w-4 h-4 text-skyGlow-400" />
            <span>Pusat Pendaftaran & Petunjuk Teknis Resmi</span>
          </div>
          <h2 className="font-heading font-black text-3xl sm:text-5xl text-pureWhite tracking-tight mb-4">
            Cabang Lomba & Petunjuk Teknis 2027
          </h2>
          <p className="text-sm sm:text-base text-royalBlue-100 leading-relaxed">
            Kompetisi tingkat Nasional untuk jenjang <strong>SD/MI Sederajat</strong> dan <strong>SMP/MTs Sederajat</strong>.
            Setiap jenjang menyelenggarakan 5 cabang lomba pilihan dengan ketentuan resmi di bawah ini.
          </p>
        </div>

        {/* Jenjang Categorization Notice / Banner */}
        <div className="max-w-4xl mx-auto mb-8 p-4 rounded-2xl bg-royalBlue-850/80 border border-skyGlow-400/30 backdrop-blur-md">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs sm:text-sm text-royalBlue-100">
            <div className="flex items-center gap-2.5">
              <Layers className="w-4 h-4 text-skyGlow-300 shrink-0" />
              <span>
                <strong className="text-white">Distribusi Jenjang:</strong> MHQ, LCCI, Adzan, dan Dai Muda dibuka untuk <strong>SD/MI & SMP/MTs</strong>. Cabang <strong>Mewarnai</strong> khusus SD/MI, sedangkan <strong>Kaligrafi</strong> khusus SMP/MTs.
              </span>
            </div>
            <span className="shrink-0 font-bold px-2.5 py-1 rounded-lg bg-royalBlue-900 text-skyGlow-300 border border-royalBlue-700">
              5 Lomba per Jenjang
            </span>
          </div>
        </div>

        {/* Segmented Jenjang Switcher Tabs - Blue & White */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex p-1.5 rounded-2xl bg-royalBlue-850 border border-royalBlue-700 shadow-xl max-w-lg w-full">
            <button
              type="button"
              onClick={() => {
                setActiveJenjang("sd");
                setSelectedCategory("Semua");
              }}
              className={`flex-1 py-3 px-4 rounded-xl font-heading font-bold text-sm sm:text-base transition-all duration-200 flex items-center justify-center gap-2 ${
                activeJenjang === "sd"
                  ? "bg-gradient-to-r from-royalBlue-600 to-skyGlow-500 text-white shadow-lg shadow-royalBlue-600/40"
                  : "text-royalBlue-200 hover:text-white"
              }`}
            >
              <span>SD / MI Sederajat</span>
              <span className={`text-[11px] px-2 py-0.5 rounded-full ${activeJenjang === "sd" ? "bg-white/20 text-white" : "bg-royalBlue-900 text-royalBlue-300"}`}>
                5 Lomba
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveJenjang("smp");
                setSelectedCategory("Semua");
              }}
              className={`flex-1 py-3 px-4 rounded-xl font-heading font-bold text-sm sm:text-base transition-all duration-200 flex items-center justify-center gap-2 ${
                activeJenjang === "smp"
                  ? "bg-gradient-to-r from-royalBlue-600 to-skyGlow-500 text-white shadow-lg shadow-royalBlue-600/40"
                  : "text-royalBlue-200 hover:text-white"
              }`}
            >
              <span>SMP / MTs Sederajat</span>
              <span className={`text-[11px] px-2 py-0.5 rounded-full ${activeJenjang === "smp" ? "bg-white/20 text-white" : "bg-royalBlue-900 text-royalBlue-300"}`}>
                5 Lomba
              </span>
            </button>
          </div>
        </div>

        {/* 3 Core Action Cards (Juknis, Pendaftaran, Pengumpulan) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {/* 1. JUKNIS CARD */}
          <div className="card-surface p-6 sm:p-7 rounded-3xl border border-royalBlue-700 flex flex-col justify-between hover:border-skyGlow-400/80 transition-all duration-200 group">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-2xl bg-royalBlue-800 border border-skyGlow-400/40 flex items-center justify-center text-skyGlow-300 group-hover:scale-105 transition-transform">
                  <FileText className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-royalBlue-900 text-skyGlow-300 border border-royalBlue-700">
                  Google Drive Resmi
                </span>
              </div>
              <h3 className="font-heading font-bold text-xl text-white mb-2">
                Petunjuk Teknis (Juknis)
              </h3>
              <p className="text-xs sm:text-sm text-royalBlue-100 leading-relaxed mb-6">
                Unduh regulasi resmi, susunan acara, dan ketentuan teknis untuk seluruh 5 cabang lomba {currentData.title}.
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <GlowButton
                  href={currentData.links.juknis}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="royal"
                  className="flex-1 py-3 px-4 text-xs sm:text-sm"
                >
                  <span>Buka Drive Juknis</span>
                  <ExternalLink className="w-4 h-4" />
                </GlowButton>
                <button
                  type="button"
                  onClick={() => handleCopy(currentData.links.juknis, "juknis")}
                  className="p-3 rounded-xl bg-royalBlue-900 hover:bg-royalBlue-800 border border-royalBlue-700 text-royalBlue-200 hover:text-white transition-all hover:border-skyGlow-400 hover:shadow-lg hover:shadow-royalBlue-600/30"
                  title="Salin tautan Juknis"
                >
                  {copiedLink === "juknis" ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
              <p className="text-[11px] text-royalBlue-200 text-center">
                Atau unduh berkas (.docx) langsung pada tiap kartu lomba di bawah.
              </p>
            </div>
          </div>

          {/* 2. PENDAFTARAN CARD */}
          <div className="card-surface p-6 sm:p-7 rounded-3xl border border-skyGlow-400/40 flex flex-col justify-between hover:border-skyGlow-300 transition-all duration-200 group relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-32 h-32 bg-skyGlow-400/10 blur-2xl pointer-events-none rounded-full" />
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-2xl bg-royalBlue-700 border border-skyGlow-300/50 flex items-center justify-center text-white group-hover:scale-105 transition-transform">
                  <UserPlus className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-950/80 text-emerald-300 border border-emerald-500/40 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Formulir Terbuka
                </span>
              </div>
              <h3 className="font-heading font-bold text-xl text-white mb-2">
                Pendaftaran Online
              </h3>
              <p className="text-xs sm:text-sm text-royalBlue-100 leading-relaxed mb-4">
                Registrasi resmi peserta lomba {currentData.title}. Transfer ke Bank Jago Syariah Rek. <strong>5030 3669 7010</strong> a.n. Haekal Syahri Aufa Shiddiq.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <GlowButton
                href={currentData.links.pendaftaran}
                target="_blank"
                rel="noopener noreferrer"
                variant="royal"
                className="flex-1 py-3 px-4 text-xs sm:text-sm"
              >
                <span>Daftar Sekarang</span>
                <ExternalLink className="w-4 h-4" />
              </GlowButton>
              <button
                type="button"
                onClick={() => handleCopy(currentData.links.pendaftaran, "daftar")}
                className="p-3 rounded-xl bg-royalBlue-900 hover:bg-royalBlue-800 border border-royalBlue-700 text-royalBlue-200 hover:text-white transition-all hover:border-skyGlow-400 hover:shadow-lg hover:shadow-royalBlue-600/30"
                title="Salin tautan formulir pendaftaran"
              >
                {copiedLink === "daftar" ? (
                  <Check className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {/* 3. PENGUMPULAN KARYA CARD */}
          <div className="card-surface p-6 sm:p-7 rounded-3xl border border-royalBlue-700 flex flex-col justify-between hover:border-skyGlow-400/80 transition-all duration-200 group">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-2xl bg-royalBlue-800 border border-skyGlow-400/40 flex items-center justify-center text-skyGlow-300 group-hover:scale-105 transition-transform">
                  <UploadCloud className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-royalBlue-900 text-skyGlow-300 border border-royalBlue-700">
                  Babak Penyisihan
                </span>
              </div>
              <h3 className="font-heading font-bold text-xl text-white mb-2">
                Pengumpulan Karya
              </h3>
              <p className="text-xs sm:text-sm text-royalBlue-100 leading-relaxed mb-6">
                Unggah video adzan, video ceramah dai muda, scan karya mewarnai (SD), atau scan karya kaligrafi (SMP) babak penyisihan.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <GlowButton
                href={currentData.links.pengumpulan}
                target="_blank"
                rel="noopener noreferrer"
                variant="sky"
                className="flex-1 py-3 px-4 text-xs sm:text-sm"
              >
                <span>Upload Karya</span>
                <ExternalLink className="w-4 h-4" />
              </GlowButton>
              <button
                type="button"
                onClick={() => handleCopy(currentData.links.pengumpulan, "karya")}
                className="p-3 rounded-xl bg-royalBlue-900 hover:bg-royalBlue-800 border border-royalBlue-700 text-royalBlue-200 hover:text-white transition-all hover:border-skyGlow-400 hover:shadow-lg hover:shadow-skyGlow-500/30"
                title="Salin tautan pengumpulan karya"
              >
                {copiedLink === "karya" ? (
                  <Check className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Competitions Section */}
        <div className="pt-6 border-t border-royalBlue-800">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
            <div>
              <h3 className="font-heading font-black text-2xl text-white flex items-center gap-2">
                <span>Daftar Cabang Lomba {currentData.title}</span>
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-royalBlue-700 text-pureWhite border border-skyGlow-400/40">
                  {filteredCompetitions.length} Lomba
                </span>
              </h3>
              <p className="text-xs sm:text-sm text-royalBlue-100">
                Pilih cabang lomba untuk melihat rincian juknis lengkap atau unduh dokumen resminya.
              </p>
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-royalBlue-300 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Cari cabang lomba..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-royalBlue-850 border border-royalBlue-700 text-xs sm:text-sm text-white placeholder-royalBlue-300 focus:outline-none focus:border-skyGlow-400 transition-colors shadow-inner"
              />
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 mb-8">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`text-xs font-bold px-4 py-2 rounded-full transition-all duration-150 ${
                  selectedCategory === cat
                    ? "bg-royalBlue-600 text-white shadow-md shadow-royalBlue-600/40 border border-skyGlow-400"
                    : "bg-royalBlue-850 text-royalBlue-200 hover:text-white border border-royalBlue-700"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Competitions Grid - 5 Lomba with Covers & Badges */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCompetitions.map((comp) => (
              <div
                key={comp.id}
                className="rounded-3xl bg-royalBlue-850/90 border border-royalBlue-700 hover:border-skyGlow-400 transition-all duration-200 flex flex-col justify-between group hover:-translate-y-1 shadow-xl overflow-hidden"
              >
                {/* Poster Cover Image Header */}
                <div className="relative h-44 w-full bg-royalBlue-900 overflow-hidden border-b border-royalBlue-750">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={comp.coverUrl}
                    alt={comp.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-royalBlue-950 via-royalBlue-950/40 to-transparent" />

                  {/* Badges on Cover */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                    {/* Jenjang Badge */}
                    {comp.scope === "both" ? (
                      <span className="text-[10px] font-extrabold px-2.5 py-1 rounded-full bg-skyGlow-500/90 text-royalBlue-950 shadow-md backdrop-blur-md">
                        SD/MI & SMP/MTs
                      </span>
                    ) : comp.scope === "sd-only" ? (
                      <span className="text-[10px] font-extrabold px-2.5 py-1 rounded-full bg-emerald-500 text-emerald-950 shadow-md backdrop-blur-md">
                        Khusus SD/MI
                      </span>
                    ) : (
                      <span className="text-[10px] font-extrabold px-2.5 py-1 rounded-full bg-amber-400 text-amber-950 shadow-md backdrop-blur-md">
                        Khusus SMP/MTs
                      </span>
                    )}

                    {/* Participation Type Badge */}
                    <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-royalBlue-900/90 text-white border border-royalBlue-600 shadow-md backdrop-blur-md flex items-center gap-1">
                      {comp.type.includes("Kelompok") ? (
                        <Users className="w-3 h-3 text-skyGlow-300" />
                      ) : (
                        <User className="w-3 h-3 text-skyGlow-400" />
                      )}
                      <span>{comp.type}</span>
                    </span>
                  </div>

                  {/* Category Pill at bottom of cover */}
                  <div className="absolute bottom-3 left-3">
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-royalBlue-900/95 text-skyGlow-300 border border-royalBlue-600 shadow-sm">
                      {comp.category}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="font-heading font-black text-xl text-white mb-2 group-hover:text-skyGlow-300 transition-colors">
                      {comp.name}
                    </h4>
                    <p className="text-xs sm:text-sm text-royalBlue-100 leading-relaxed mb-4 line-clamp-3">
                      {comp.description}
                    </p>

                    {/* Quick Specs */}
                    <div className="space-y-1.5 p-3 rounded-xl bg-royalBlue-900/70 border border-royalBlue-750 mb-5 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="text-royalBlue-200">Biaya Pendaftaran:</span>
                        <span className="font-extrabold text-emerald-400">{comp.biayaDetail}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-royalBlue-200">Penyisihan:</span>
                        <span className="font-medium text-white truncate max-w-[170px] text-right">
                          {comp.tempat.penyisihan.includes("Online") ? "Online (Upload)" : "Offline di PPIT"}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-royalBlue-200">Grand Final:</span>
                        <span className="font-semibold text-skyGlow-300">Offline PPIT Mungkid</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions Footer */}
                  <div className="pt-3 border-t border-royalBlue-750 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveModalCompetition(comp);
                        setModalTab("ketentuan");
                      }}
                      className="flex-1 py-2.5 px-3 rounded-xl bg-royalBlue-800 hover:bg-royalBlue-700 border border-royalBlue-650 hover:border-skyGlow-400 text-xs font-bold text-white transition-all flex items-center justify-center gap-1.5"
                    >
                      <Info className="w-3.5 h-3.5 text-skyGlow-400" />
                      <span>Detail Juknis</span>
                    </button>

                    <a
                      href={comp.docxUrl}
                      download
                      className="py-2.5 px-3 rounded-xl bg-gradient-to-r from-royalBlue-600 to-skyGlow-500 hover:from-royalBlue-500 hover:to-skyGlow-400 text-xs font-bold text-white transition-all shadow-md shadow-royalBlue-600/30 flex items-center gap-1.5"
                      title={`Unduh Dokumen Juknis ${comp.name} (.docx)`}
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>.docx</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredCompetitions.length === 0 && (
            <div className="text-center py-12 bg-royalBlue-850/40 rounded-2xl border border-royalBlue-750">
              <p className="text-sm text-royalBlue-200">
                Tidak ada cabang lomba yang cocok dengan kata kunci &ldquo;{searchQuery}&rdquo;.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* RICH MODAL DETAIL JUKNIS LOMBA */}
      {activeModalCompetition && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-royalBlue-950/85 backdrop-blur-md animate-in fade-in duration-150 overflow-y-auto">
          <div className="bg-royalBlue-900 border border-skyGlow-400/60 rounded-3xl max-w-2xl w-full shadow-2xl relative overflow-hidden my-8 max-h-[90vh] flex flex-col">
            {/* Modal Top Header with Cover Thumbnail */}
            <div className="relative p-6 bg-gradient-to-r from-royalBlue-950 via-royalBlue-900 to-royalBlue-850 border-b border-royalBlue-750 flex items-start gap-4">
              {/* Cover Poster Image */}
              <div className="w-20 h-28 rounded-xl overflow-hidden shrink-0 border border-royalBlue-600 shadow-md hidden sm:block">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={activeModalCompetition.coverUrl}
                  alt={activeModalCompetition.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1 pr-8">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-royalBlue-800 text-skyGlow-300 border border-royalBlue-600">
                    {activeModalCompetition.category}
                  </span>
                  {activeModalCompetition.scope === "both" ? (
                    <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-skyGlow-500/90 text-royalBlue-950">
                      SD/MI & SMP/MTs
                    </span>
                  ) : activeModalCompetition.scope === "sd-only" ? (
                    <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-emerald-500 text-emerald-950">
                      Khusus SD/MI Sederajat
                    </span>
                  ) : (
                    <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-amber-400 text-amber-950">
                      Khusus SMP/MTs Sederajat
                    </span>
                  )}
                  <span className="text-[11px] font-medium text-royalBlue-200">
                    • {activeModalCompetition.type}
                  </span>
                </div>

                <h3 className="font-heading font-black text-2xl sm:text-3xl text-white mb-2 leading-tight">
                  {activeModalCompetition.name}
                </h3>
                <p className="text-xs text-royalBlue-100 leading-relaxed">
                  {activeModalCompetition.description}
                </p>
              </div>

              {/* Close Button */}
              <button
                type="button"
                onClick={() => setActiveModalCompetition(null)}
                className="absolute top-5 right-5 p-2 rounded-xl text-royalBlue-200 hover:text-white bg-royalBlue-800/80 hover:bg-royalBlue-700 transition-colors"
                aria-label="Tutup Detail"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Navigation Tabs */}
            <div className="flex border-b border-royalBlue-750 bg-royalBlue-950/60 px-4 sm:px-6 overflow-x-auto gap-2">
              {[
                { id: "ketentuan", label: "Ketentuan & Lokasi", icon: MapPin },
                { id: "jadwal", label: "Susunan Acara", icon: Calendar },
                { id: "penilaian", label: "Sistem & Kriteria", icon: ShieldCheck },
                { id: "hadiah", label: "Hadiah & Kontak", icon: Award },
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setModalTab(tab.id as typeof modalTab)}
                    className={`py-3 px-3.5 text-xs sm:text-sm font-bold border-b-2 transition-all flex items-center gap-1.5 whitespace-nowrap ${
                      modalTab === tab.id
                        ? "border-skyGlow-400 text-white bg-royalBlue-800/40"
                        : "border-transparent text-royalBlue-200 hover:text-white"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Modal Body Scrollable Content */}
            <div className="p-6 overflow-y-auto space-y-4 text-xs sm:text-sm flex-1">
              {/* TAB 1: KETENTUAN & LOKASI */}
              {modalTab === "ketentuan" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="p-3.5 rounded-xl bg-royalBlue-850 border border-royalBlue-700">
                      <span className="text-[11px] text-royalBlue-300 block mb-1">Jenjang Kategori</span>
                      <strong className="text-white text-sm">{activeModalCompetition.jenjangLabel}</strong>
                    </div>

                    <div className="p-3.5 rounded-xl bg-royalBlue-850 border border-royalBlue-700">
                      <span className="text-[11px] text-royalBlue-300 block mb-1">Bentuk Kepesertaan</span>
                      <strong className="text-white text-sm">{activeModalCompetition.type}</strong>
                    </div>

                    <div className="p-3.5 rounded-xl bg-royalBlue-850 border border-royalBlue-700">
                      <span className="text-[11px] text-royalBlue-300 block mb-1">Kuota Peserta</span>
                      <strong className="text-white text-sm">{activeModalCompetition.kuota}</strong>
                    </div>

                    <div className="p-3.5 rounded-xl bg-royalBlue-850 border border-royalBlue-700">
                      <span className="text-[11px] text-royalBlue-300 block mb-1">Biaya Pendaftaran</span>
                      <strong className="text-emerald-400 text-sm">{activeModalCompetition.biayaDetail}</strong>
                    </div>
                  </div>

                  {/* Lokasi Babak Penyisihan & Grand Final */}
                  <div className="p-4 rounded-2xl bg-royalBlue-850/80 border border-royalBlue-700 space-y-2.5">
                    <h5 className="font-bold text-white text-xs uppercase tracking-wider flex items-center gap-1.5 text-skyGlow-300">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>Lokasi & Tempat Pelaksanaan</span>
                    </h5>
                    <div className="space-y-1.5 text-xs">
                      <div className="flex flex-col sm:flex-row sm:justify-between py-1 border-b border-royalBlue-750">
                        <span className="text-royalBlue-200">Babak Penyisihan:</span>
                        <span className="font-semibold text-white">{activeModalCompetition.tempat.penyisihan}</span>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:justify-between py-1">
                        <span className="text-royalBlue-200">Babak Grand Final:</span>
                        <span className="font-semibold text-skyGlow-300">{activeModalCompetition.tempat.final}</span>
                      </div>
                    </div>
                  </div>

                  {/* Rekening Transfer Bank Jago Syariah */}
                  <div className="p-4 rounded-2xl bg-gradient-to-r from-royalBlue-850 to-royalBlue-800 border border-skyGlow-400/40">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <CreditCard className="w-4 h-4 text-emerald-400" />
                        <h5 className="font-bold text-white text-xs uppercase tracking-wider">
                          Rekening Pembayaran Resmi
                        </h5>
                      </div>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-500/30">
                        {activeModalCompetition.rekening.bank}
                      </span>
                    </div>

                    <div className="flex items-center justify-between p-3 rounded-xl bg-royalBlue-900 border border-royalBlue-700">
                      <div>
                        <div className="text-base sm:text-lg font-mono font-black text-white tracking-wider">
                          {activeModalCompetition.rekening.nomor}
                        </div>
                        <div className="text-xs text-royalBlue-200">
                          a.n. <strong className="text-white">{activeModalCompetition.rekening.atasNama}</strong>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopyRekening(activeModalCompetition.rekening.nomor)}
                        className="py-2 px-3 rounded-lg bg-royalBlue-800 hover:bg-royalBlue-700 text-xs font-bold text-white transition-all border border-royalBlue-600 flex items-center gap-1.5"
                      >
                        {copiedRekening ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            <span className="text-emerald-400">Tersalin!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5 text-skyGlow-400" />
                            <span>Salin No. Rek</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: JADWAL & SUSUNAN ACARA */}
              {modalTab === "jadwal" && (
                <div className="space-y-3">
                  <h5 className="font-bold text-white text-xs uppercase tracking-wider flex items-center gap-1.5 text-skyGlow-300">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Jadwal & Agenda Pelaksanaan</span>
                  </h5>
                  <div className="rounded-2xl border border-royalBlue-700 overflow-hidden bg-royalBlue-850/80">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="bg-royalBlue-900 text-royalBlue-200 border-b border-royalBlue-700">
                          <th className="py-2.5 px-3 w-10 text-center font-bold">No</th>
                          <th className="py-2.5 px-3 font-bold">Hari / Tanggal / Waktu</th>
                          <th className="py-2.5 px-3 font-bold">Agenda Kegiatan</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-royalBlue-750">
                        {activeModalCompetition.jadwal.map((item, idx) => (
                          <tr key={idx} className="hover:bg-royalBlue-800/40">
                            <td className="py-2.5 px-3 text-center text-royalBlue-300 font-mono font-bold">
                              {item.no}
                            </td>
                            <td className="py-2.5 px-3 font-semibold text-white whitespace-nowrap">
                              {item.waktu}
                            </td>
                            <td className="py-2.5 px-3 text-royalBlue-100">
                              {item.kegiatan}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* TAB 3: SISTEM & KRITERIA PENILAIAN */}
              {modalTab === "penilaian" && (
                <div className="space-y-4">
                  {/* Sistem Lomba */}
                  <div className="p-4 rounded-2xl bg-royalBlue-850/80 border border-royalBlue-700">
                    <h5 className="font-bold text-white text-xs uppercase tracking-wider mb-2.5 flex items-center gap-1.5 text-skyGlow-300">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>Petunjuk Teknis & Sistem Lomba</span>
                    </h5>
                    <ul className="space-y-2 text-xs text-royalBlue-100">
                      {activeModalCompetition.sistemLomba.map((point, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-skyGlow-400 mt-1.5 shrink-0" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Materi / Kriteria Penilaian */}
                  <div className="p-4 rounded-2xl bg-royalBlue-850/80 border border-royalBlue-700">
                    <h5 className="font-bold text-white text-xs uppercase tracking-wider mb-2.5 flex items-center gap-1.5 text-emerald-400">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Materi & Rubrik Penilaian Dewan Juri</span>
                    </h5>
                    <ul className="space-y-2 text-xs text-royalBlue-100">
                      {activeModalCompetition.materiOrKriteria.map((point, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {/* TAB 4: HADIAH & NARAHUBUNG */}
              {modalTab === "hadiah" && (
                <div className="space-y-4">
                  {/* Hadiah Pemenang */}
                  <div className="p-4 rounded-2xl bg-royalBlue-850/80 border border-royalBlue-700">
                    <h5 className="font-bold text-white text-xs uppercase tracking-wider mb-3 flex items-center gap-1.5 text-amber-300">
                      <Award className="w-4 h-4" />
                      <span>Apresiasi & Hadiah Pemenang</span>
                    </h5>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-3">
                      {activeModalCompetition.hadiah.slice(0, 3).map((h, idx) => (
                        <div key={idx} className="p-3 rounded-xl bg-royalBlue-900 border border-royalBlue-700 text-center">
                          <div className="text-amber-400 font-heading font-black text-sm mb-1">
                            🏆 Juara {idx + 1}
                          </div>
                          <div className="text-[11px] text-royalBlue-100">
                            Trophy + Uang Pembinaan + Sertifikat
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="p-2.5 rounded-xl bg-royalBlue-900/60 border border-royalBlue-750 text-center text-xs text-skyGlow-300 font-semibold">
                      ★ Seluruh Peserta Resmi Mendapatkan E-Sertifikat Tingkat Nasional
                    </div>
                  </div>

                  {/* Contact Person Direct WA */}
                  <div className="p-4 rounded-2xl bg-royalBlue-850/80 border border-royalBlue-700">
                    <h5 className="font-bold text-white text-xs uppercase tracking-wider mb-2.5 flex items-center gap-1.5 text-skyGlow-300">
                      <PhoneCall className="w-3.5 h-3.5" />
                      <span>Contact Person (WhatsApp Panitia)</span>
                    </h5>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {activeModalCompetition.contacts.map((cp, idx) => (
                        <a
                          key={idx}
                          href={cp.waLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-3 rounded-xl bg-emerald-950/60 hover:bg-emerald-950 border border-emerald-600/40 hover:border-emerald-400 text-white transition-all flex items-center justify-between group"
                        >
                          <div>
                            <div className="text-xs font-bold text-emerald-300 group-hover:text-emerald-200">
                              {cp.name}
                            </div>
                            <div className="text-xs text-royalBlue-200 font-mono">
                              {cp.phone}
                            </div>
                          </div>
                          <span className="text-[11px] font-bold px-2 py-1 rounded bg-emerald-500 text-emerald-950 flex items-center gap-1">
                            Chat WA
                            <ExternalLink className="w-3 h-3" />
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Modal Bottom Action Bar */}
            <div className="p-4 sm:p-5 bg-royalBlue-950 border-t border-royalBlue-750 flex flex-wrap items-center justify-between gap-3">
              <a
                href={activeModalCompetition.docxUrl}
                download
                className="py-2.5 px-4 rounded-xl bg-royalBlue-800 hover:bg-royalBlue-700 border border-royalBlue-600 text-xs font-bold text-white transition-all flex items-center gap-2"
              >
                <Download className="w-4 h-4 text-skyGlow-400" />
                <span>Unduh Juknis (.docx)</span>
              </a>

              <div className="flex items-center gap-2">
                <a
                  href={currentData.links.juknis}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 px-3.5 rounded-xl bg-royalBlue-850 hover:bg-royalBlue-800 border border-royalBlue-700 text-xs font-semibold text-royalBlue-200 hover:text-white transition-colors"
                >
                  Folder Drive
                </a>

                <GlowButton
                  href={currentData.links.pendaftaran}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="royal"
                  className="py-2.5 px-5 text-xs sm:text-sm font-bold"
                >
                  <span>Daftar Lomba Ini</span>
                  <ChevronRight className="w-4 h-4" />
                </GlowButton>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
