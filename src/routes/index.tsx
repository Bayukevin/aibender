import { useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  Flame,
  Mountain,
  Pause,
  Play,
  Waves,
  Wind,
} from "lucide-react";

import heroImage from "../assets/avatar-aang-appa.png.asset.json";
import adventureMusic from "../assets/avatar-elemental-adventure.mp3.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Avatar: The Last AI Bender" },
      {
        name: "description",
        content:
          "Jelajahi dunia Avatar: The Last AI Bender, lengkap dengan musik petualangan orisinal.",
      },
      { property: "og:title", content: "Avatar: The Last AI Bender" },
      {
        property: "og:description",
        content:
          "Jelajahi dunia Avatar: The Last AI Bender, lengkap dengan musik petualangan orisinal.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const nations = [
  {
    name: "Air",
    subtitle: "KEBEBASAN",
    description: "Bergerak ringan. Melihat dunia dari sudut yang baru.",
    Icon: Wind,
    className: "air",
  },
  {
    name: "Water",
    subtitle: "KETANGGUHAN",
    description: "Mengalir bersama perubahan, tanpa kehilangan arah.",
    Icon: Waves,
    className: "water",
  },
  {
    name: "Earth",
    subtitle: "KETEGUHAN",
    description: "Berakar kuat, tetap terbuka pada kemungkinan.",
    Icon: Mountain,
    className: "earth",
  },
  {
    name: "Fire",
    subtitle: "KEBERANIAN",
    description: "Mengubah percikan kecil menjadi awal yang baru.",
    Icon: Flame,
    className: "fire",
  },
];

function Index() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    void audio
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => setIsPlaying(false));
  }, []);

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      void audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  return (
    <main className="avatar-page">
      <section className="avatar-hero" aria-labelledby="avatar-title">
        <img
          className="avatar-hero-image"
          src={heroImage.url}
          alt="Avatar dan Appa melintasi langit di atas awan"
          width={1242}
          height={1242}
          fetchPriority="high"
        />

        <header className="avatar-header">
          <a className="avatar-wordmark" href="#top" aria-label="Avatar, kembali ke atas">
            <span className="avatar-wordmark-main">AVATAR</span>
            <span className="avatar-wordmark-sub">THE LAST AI BENDER</span>
          </a>

          <nav className="avatar-nav" aria-label="Navigasi utama">
            <a href="#journey">Kisah</a>
            <a href="#nations">Empat elemen</a>
          </nav>

          <button
            className="avatar-sound-button"
            type="button"
            onClick={toggleMusic}
            aria-label={isPlaying ? "Jeda musik latar" : "Putar musik latar"}
            aria-pressed={isPlaying}
          >
            {isPlaying ? (
              <Pause aria-hidden="true" size={15} />
            ) : (
              <Play aria-hidden="true" size={15} />
            )}
            <span>{isPlaying ? "Musik aktif" : "Putar musik"}</span>
          </button>
          <audio
            ref={audioRef}
            src={adventureMusic.url}
            autoPlay
            loop
            preload="none"
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
          />
        </header>

        <div className="avatar-hero-copy" id="top">
          <p className="avatar-eyebrow">
            <span className="avatar-eyebrow-rule" />
            EMPAT ELEMEN · SATU DUNIA BARU
          </p>
          <h1 className="avatar-title" id="avatar-title">
            <span>THE LAST</span>
            <span className="avatar-title-accent">AI BENDER</span>
          </h1>
          <p className="avatar-intro-copy">
            Dunia terus berubah. Keseimbangan menemukan bentuk yang baru.
            Perjalanan sang Avatar dimulai lagi.
          </p>
          <a className="avatar-cta" href="#journey">
            <span>Jelajahi kisah</span>
            <ArrowDown aria-hidden="true" size={16} />
          </a>
        </div>

        <div className="avatar-hero-side-note" aria-hidden="true">
          AIR <span>·</span> WATER <span>·</span> EARTH <span>·</span> FIRE
        </div>

        <div className="avatar-hero-caption">
          <span>BUKU I · KESEIMBANGAN BARU</span>
          <span className="avatar-caption-status">
            <span className="avatar-status-dot" />
            SEBUAH KONSEP PETUALANGAN
          </span>
        </div>
      </section>

      <section className="avatar-journey" id="journey" aria-labelledby="journey-title">
        <div className="avatar-journey-topline">
          <span>01 / DUNIA YANG BERUBAH</span>
          <span>KESEIMBANGAN DIMULAI DARI RASA INGIN TAHU</span>
        </div>

        <div className="avatar-journey-copy">
          <p className="avatar-section-kicker">SEBUAH PETUALANGAN BARU</p>
          <h2 id="journey-title">
            Kekuatan bukan untuk dikuasai.
            <br />
            <em>Kekuatan adalah keseimbangan.</em>
          </h2>
          <p>
            Empat bangsa, empat cara memandang dunia. Saat kecerdasan baru
            hadir, perjalanan bukan tentang siapa yang paling kuat—melainkan
            tentang bagaimana semua unsur menemukan harmoni.
          </p>
        </div>

        <div className="avatar-element-heading" id="nations">
          <span>EMPAT BANGSA</span>
          <span>EMPAT JALAN MENUJU KESEIMBANGAN</span>
        </div>

        <div className="avatar-element-grid">
          {nations.map(({ name, subtitle, description, Icon, className }, index) => (
            <article className={`avatar-element-card avatar-element-${className}`} key={name}>
              <span className="avatar-element-index">0{index + 1}</span>
              <Icon aria-hidden="true" className="avatar-element-icon" size={24} strokeWidth={1.4} />
              <div>
                <p className="avatar-element-subtitle">{subtitle}</p>
                <h3>{name}</h3>
                <p className="avatar-element-description">{description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer className="avatar-footer">
        <span>AVATAR · THE LAST AI BENDER</span>
        <span>Konsep penggemar. Tidak berafiliasi dengan pemilik resmi Avatar.</span>
      </footer>
    </main>
  );
}
