"use client";

import { useState } from "react";
import Image from "next/image";
import { MessageCircle, Phone, Copy, Check, ArrowUpRight, CreditCard, User, ExternalLink } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";

function InstagramIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export default function Footer() {
  const [copiedItem, setCopiedItem] = useState<string | null>(null);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedItem(id);
    setTimeout(() => setCopiedItem(null), 2000);
  };

  const contactPersons = [
    {
      name: "Abdul Aziz Sumanto",
      phone: "082220259158",
      displayPhone: "0822-2025-9158",
      waLink: "https://wa.me/6282220259158",
      id: "cp-aziz",
    },
    {
      name: "Faiz Hussain Mubarak",
      phone: "0895429582826",
      displayPhone: "0895-4295-82826",
      waLink: "https://wa.me/62895429582826",
      id: "cp-faiz",
    },
  ];

  return (
    <footer id="kontak" className="pt-20 pb-12 border-t border-royalBlue-800 bg-royalBlue-950 relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-16">
          {/* Brand & Organization */}
          <div className="lg:col-span-5">
            <a href="#hero" className="flex items-center gap-3 mb-4 group">
              <div className="w-12 h-12 rounded-2xl bg-pureWhite p-1 border border-skyGlow-400/50 shadow-md flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                <Image
                  src="/logo.jpg"
                  alt="Seven Skies 2027 Logo"
                  width={48}
                  height={48}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-extrabold text-lg tracking-wider text-pureWhite">
                  SEVEN SKIES 2027
                </span>
                <span className="text-xs text-skyGlow-300 font-medium">
                  Rohis Fatahillah • {siteConfig.meta.organizer}
                </span>
              </div>
            </a>
            <p className="text-xs sm:text-sm text-royalBlue-100 leading-relaxed max-w-md mb-6">
              Ajang kompetisi 6 cabang lomba nasional: <strong>LCCI, Kaligrafi, MHQ, Mewarnai, Adzan, dan Dai Muda</strong>. Mewadahi prestasi dan integritas pelajar muslim se-Indonesia.
            </p>

            {/* Official Rekening Card */}
            <div className="p-4 rounded-2xl bg-royalBlue-900/90 border border-royalBlue-700 max-w-md shadow-lg">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-emerald-400" />
                  <span className="text-xs font-bold uppercase tracking-wider text-white">
                    Rekening Pembayaran Resmi
                  </span>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-500/30">
                  Bank Jago Syariah
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-base font-mono font-black text-white tracking-wider">
                    5030 3669 7010
                  </div>
                  <div className="text-xs text-royalBlue-200">
                    a.n. <strong className="text-white">Haekal Syahri Aufa Shiddiq</strong>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy("503036697010", "rek")}
                  className="py-1.5 px-3 rounded-lg bg-royalBlue-800 hover:bg-royalBlue-700 text-xs font-bold text-white transition-all border border-royalBlue-600 flex items-center gap-1.5"
                  title="Salin nomor rekening"
                >
                  {copiedItem === "rek" ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Tersalin!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-skyGlow-400" />
                      <span>Salin Rek</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Contact Persons */}
          <div className="lg:col-span-4">
            <h4 className="font-heading font-bold text-sm text-pureWhite uppercase tracking-wider mb-4 flex items-center gap-2">
              <User className="w-4 h-4 text-skyGlow-400" />
              <span>Contact Person Panitia</span>
            </h4>
            <div className="space-y-3">
              {contactPersons.map((cp) => (
                <div
                  key={cp.id}
                  className="p-3.5 rounded-2xl bg-royalBlue-850/90 border border-royalBlue-700 flex items-center justify-between shadow-md"
                >
                  <div>
                    <div className="text-xs font-bold text-white mb-0.5">
                      {cp.name}
                    </div>
                    <div className="text-xs font-mono text-royalBlue-200">
                      {cp.displayPhone}
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleCopy(cp.phone, cp.id)}
                      className="p-2 rounded-lg bg-royalBlue-750 hover:bg-royalBlue-700 text-royalBlue-200 hover:text-white transition-colors"
                      title={`Salin nomor ${cp.name}`}
                    >
                      {copiedItem === cp.id ? (
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                    <a
                      href={cp.waLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-1.5 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all flex items-center gap-1 shadow-sm"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>WA</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Official Social Channels & Quick Nav */}
          <div className="lg:col-span-3">
            <h4 className="font-heading font-bold text-sm text-pureWhite uppercase tracking-wider mb-4">
              Kanal Resmi Panitia
            </h4>
            <div className="space-y-2.5 mb-6">
              <a
                href={`https://instagram.com/${siteConfig.contacts.instagram.official}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 rounded-xl bg-royalBlue-850 border border-royalBlue-700 hover:border-skyGlow-400 text-xs text-royalBlue-100 hover:text-white transition-all group shadow-md"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-royalBlue-750 text-skyGlow-300 flex items-center justify-center">
                    <InstagramIcon className="w-4 h-4" />
                  </div>
                  <span className="font-semibold">@{siteConfig.contacts.instagram.official}</span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-royalBlue-300 group-hover:text-white" />
              </a>

              <a
                href={`https://instagram.com/${siteConfig.contacts.instagram.rohis}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 rounded-xl bg-royalBlue-850 border border-royalBlue-700 hover:border-skyGlow-400 text-xs text-royalBlue-100 hover:text-white transition-all group shadow-md"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-royalBlue-750 text-skyGlow-300 flex items-center justify-center">
                    <InstagramIcon className="w-4 h-4" />
                  </div>
                  <span className="font-semibold">@{siteConfig.contacts.instagram.rohis}</span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-royalBlue-300 group-hover:text-white" />
              </a>
            </div>

            <div className="text-xs text-royalBlue-200">
              <span className="block font-semibold text-royalBlue-100 mb-1">Tautan Cepat:</span>
              <div className="flex flex-wrap gap-2">
                <a href="#lomba" className="hover:text-white underline">Cabang Lomba</a>
                <span>•</span>
                <a href="#twibbon" className="hover:text-white underline">Twibbon</a>
                <span>•</span>
                <a href="#faq" className="hover:text-white underline">FAQ</a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Credits & Copyright */}
        <div className="pt-8 border-t border-royalBlue-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-royalBlue-200 text-center sm:text-left">
          <p>
            © 2027 <strong>Seven Skies</strong> — SMAIT Ihsanul Fikri Mungkid. Seluruh Hak Cipta Dilindungi.
          </p>
          <p className="font-medium text-skyGlow-300">
            Official Competition &amp; Event Portal
          </p>
        </div>
      </div>
    </footer>
  );
}
