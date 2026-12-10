"use client";

import { useState } from "react";
import { Copy, Check, Share2 } from "lucide-react";

interface CaptionPanelProps {
  captionTemplate: string;
}

export default function CaptionPanel({ captionTemplate }: CaptionPanelProps) {
  const [name, setName] = useState("");
  const [school, setSchool] = useState("");
  const [friends, setFriends] = useState(["", "", "", "", ""]);
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const friendMentions = friends
    .map((f, i) => f.trim() ? (f.trim().startsWith("@") ? f.trim() : `@${f.trim()}`) : `@temen${i + 1}`)
    .join(" ");

  const previewText = captionTemplate
    .replace("[Nama]", name || "[Nama]")
    .replace("[Asal Sekolah]", school || "[Asal Sekolah]")
    .replace("@temen1 @temen2 @temen3 @temen4 @temen5", friendMentions);

  const handleFriendChange = (index: number, value: string) => {
    const updated = [...friends];
    updated[index] = value;
    setFriends(updated);
  };

  const handleCopy = async () => {
    setErrorMessage(null);
    if (typeof navigator.clipboard === "undefined") {
      setErrorMessage(
        "Browser Anda tidak mendukung salin otomatis. Silakan pilih teks di atas dan salin secara manual."
      );
      return;
    }
    try {
      await navigator.clipboard.writeText(previewText);
      setCopyStatus("copied");
      const timer = setTimeout(() => setCopyStatus("idle"), 2000);
      return () => clearTimeout(timer);
    } catch (err: unknown) {
      setCopyStatus("error");
      const isDomException = err instanceof DOMException;
      if (isDomException && (err as DOMException).name === "NotAllowedError") {
        setErrorMessage(
          "Gagal menyalin. Izin akses clipboard ditolak. Silakan salin teks secara manual."
        );
      } else {
        setErrorMessage(
          "Gagal menyalin caption. Silakan pilih teks di atas dan salin secara manual."
        );
      }
    }
  };

  return (
    <div className="max-w-4xl mx-auto mt-6 card-surface p-6 sm:p-10 rounded-3xl border border-skyGlow-400/30 shadow-2xl">
      {/* Header */}
      <div className="flex items-center gap-2 mb-6">
        <Share2 className="w-5 h-5 text-skyGlow-300" />
        <h3 className="font-heading font-black text-lg sm:text-xl text-pureWhite">
          Salin Caption Instagram
        </h3>
      </div>

      {/* Input Fields — Nama & Sekolah */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-skyGlow-300 uppercase tracking-wider">
            Nama
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={100}
            placeholder="Masukkan namamu"
            className="bg-royalBlue-900 border border-royalBlue-700 focus:border-skyGlow-400 rounded-xl px-4 py-2.5 text-sm text-pureWhite placeholder:text-royalBlue-400 outline-none transition-colors"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-skyGlow-300 uppercase tracking-wider">
            Asal Sekolah
          </label>
          <input
            type="text"
            value={school}
            onChange={(e) => setSchool(e.target.value)}
            maxLength={150}
            placeholder="Masukkan asal sekolahmu"
            className="bg-royalBlue-900 border border-royalBlue-700 focus:border-skyGlow-400 rounded-xl px-4 py-2.5 text-sm text-pureWhite placeholder:text-royalBlue-400 outline-none transition-colors"
          />
        </div>
      </div>

      {/* Tag 5 Teman */}
      <div className="mb-5 p-4 rounded-2xl bg-royalBlue-900/60 border border-skyGlow-400/20">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-base">👥</span>
          <p className="text-xs font-semibold text-skyGlow-300 uppercase tracking-wider">
            Tag 5 Teman — Jangan lupa mention!
          </p>
        </div>
        <p className="text-xs text-royalBlue-300 mb-3 leading-relaxed">
          Tantang teman-temanmu untuk ikut berpartisipasi di SEVEN SKIES 2027. Isi username Instagram mereka di bawah (tanpa atau dengan @).
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {friends.map((f, i) => (
            <input
              key={i}
              type="text"
              value={f}
              onChange={(e) => handleFriendChange(i, e.target.value)}
              maxLength={50}
              placeholder={`Teman ${i + 1}`}
              className="bg-royalBlue-900 border border-royalBlue-700 focus:border-skyGlow-400 rounded-xl px-3 py-2 text-sm text-pureWhite placeholder:text-royalBlue-500 outline-none transition-colors text-center"
            />
          ))}
        </div>
      </div>

      {/* Preview Area */}
      <div className="mb-5">
        <label className="text-xs font-semibold text-skyGlow-300 uppercase tracking-wider mb-2 block">
          Preview Caption
        </label>
        <textarea
          readOnly
          value={previewText}
          aria-label="Preview caption Instagram"
          className="w-full h-52 bg-royalBlue-900 border border-royalBlue-700 rounded-xl px-4 py-3 text-sm text-royalBlue-100 leading-relaxed resize-none outline-none overflow-y-auto"
        />
      </div>

      {/* Copy Button */}
      <button
        type="button"
        onClick={handleCopy}
        className="w-full sm:w-auto py-3.5 px-8 rounded-xl font-heading font-extrabold text-sm bg-gradient-to-r from-royalBlue-600 via-skyGlow-500 to-royalBlue-600 hover:from-royalBlue-500 hover:to-skyGlow-400 text-white flex items-center justify-center gap-2 transition-all duration-200 shadow-xl shadow-royalBlue-600/30 hover:shadow-royalBlue-500/50 hover:-translate-y-0.5 border border-skyGlow-300"
      >
        {copyStatus === "copied" ? (
          <>
            <Check className="w-4 h-4 text-emerald-300" />
            <span>Caption Tersalin!</span>
          </>
        ) : (
          <>
            <Copy className="w-4 h-4" />
            <span>Salin Caption</span>
          </>
        )}
      </button>

      {/* Error / Fallback Message */}
      {errorMessage && (
        <p className="mt-3 text-xs text-amber-300 leading-relaxed">
          {errorMessage}
        </p>
      )}
    </div>
  );
}