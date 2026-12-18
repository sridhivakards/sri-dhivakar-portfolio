import React, { useEffect, useRef, useState } from 'react';

interface CertificateTile {
  title: string;
  issuer: string;
  date: string;
  image?: string;
  imageBg?: string;
  badgeTag?: string;
  highlights?: string[];
}

const ROW_1_TILES: CertificateTile[] = [
  {
    title: 'AI Foundations',
    issuer: 'OpenAI Academy',
    date: 'Completed',
    image: '/certificates/openai-ai-foundations.jpg',
    imageBg: '#F4F4F5',
  },
  {
    title: 'Claude 101',
    issuer: 'Claude Academy',
    date: 'Dec 15, 2026',
    image: '/certificates/claude-101.png',
    imageBg: '#D87254',
  },
  {
    title: 'GenAI Powered Data Analytics',
    issuer: 'TATA · Forage',
    date: 'Dec 10, 2026',
    image: '/certificates/tata-genai-analytics.png',
    imageBg: '#FFFFFF',
  },
  {
    title: 'Data Analytics Internship',
    issuer: 'NoviTech R&D Pvt Ltd',
    date: 'Verified Experience',
    badgeTag: 'CERTIFIED INTERNSHIP',
    highlights: ['Python', 'SQL', 'EDA', 'Excel Dashboards'],
  },
  {
    title: 'AI Foundations',
    issuer: 'OpenAI Academy',
    date: 'Completed',
    image: '/certificates/openai-ai-foundations.jpg',
    imageBg: '#F4F4F5',
  },
  {
    title: 'Data Analytics & ML',
    issuer: 'New Technology Career Solutions',
    date: 'Verified Experience',
    badgeTag: 'ML WORKFLOWS',
    highlights: ['Pandas', 'NumPy', 'Matplotlib', 'Scikit-learn'],
  },
];

const ROW_2_TILES: CertificateTile[] = [
  {
    title: 'GenAI Powered Data Analytics',
    issuer: 'TATA · Forage',
    date: 'Dec 10, 2026',
    image: '/certificates/tata-genai-analytics.png',
    imageBg: '#FFFFFF',
  },
  {
    title: 'Claude 101',
    issuer: 'Claude Academy',
    date: 'Dec 15, 2026',
    image: '/certificates/claude-101.png',
    imageBg: '#D87254',
  },
  {
    title: 'B.Tech AI & Data Science',
    issuer: 'RVS Technical Campus',
    date: 'Class of 2027 · 7.5 CGPA',
    badgeTag: 'DEGREE TRACK',
    highlights: ['Machine Learning', 'Deep Learning', 'SQL Warehouses'],
  },
  {
    title: 'AI Foundations',
    issuer: 'OpenAI Academy',
    date: 'Completed',
    image: '/certificates/openai-ai-foundations.jpg',
    imageBg: '#F4F4F5',
  },
  {
    title: 'GenAI Powered Data Analytics',
    issuer: 'TATA · Forage',
    date: 'Dec 10, 2026',
    image: '/certificates/tata-genai-analytics.png',
    imageBg: '#FFFFFF',
  },
  {
    title: 'Claude 101',
    issuer: 'Claude Academy',
    date: 'Dec 15, 2026',
    image: '/certificates/claude-101.png',
    imageBg: '#D87254',
  },
];

const TRIPLED_ROW_1 = [...ROW_1_TILES, ...ROW_1_TILES, ...ROW_1_TILES];
const TRIPLED_ROW_2 = [...ROW_2_TILES, ...ROW_2_TILES, ...ROW_2_TILES];

const CertificateCard: React.FC<{ tile: CertificateTile }> = ({ tile }) => {
  if (tile.image) {
    return (
      <div className="w-[420px] h-[270px] shrink-0 rounded-2xl overflow-hidden border border-[#D7E2EA]/20 bg-[#141414] flex flex-col">
        <div
          className="flex-1 min-h-0 flex items-center justify-center p-3"
          style={{ backgroundColor: tile.imageBg ?? '#1A1A1A' }}
        >
          <img
            src={tile.image}
            alt={`${tile.title} - ${tile.issuer}`}
            className="max-h-full max-w-full object-contain rounded-lg"
          />
        </div>
        <div className="px-4 py-2.5 bg-[#121212] border-t border-[#D7E2EA]/10 flex items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="text-xs font-medium uppercase tracking-wider text-[#D7E2EA] truncate">
              {tile.title}
            </p>
            <p className="text-[11px] font-light text-[#D7E2EA]/60 truncate">
              {tile.issuer}
            </p>
          </div>
          <span className="text-[10px] uppercase tracking-widest text-[#BBCCD7]/80 shrink-0">
            {tile.date}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-[420px] h-[270px] shrink-0 rounded-2xl overflow-hidden border border-[#D7E2EA]/20 bg-gradient-to-br from-[#16181D] via-[#101114] to-[#0C0C0C] p-6 flex flex-col justify-between">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[10px] uppercase tracking-widest px-3 py-1 rounded-full border border-[#D7E2EA]/25 text-[#BBCCD7]">
          {tile.badgeTag}
        </span>
        <span className="text-[11px] font-light text-[#D7E2EA]/60">
          {tile.date}
        </span>
      </div>

      <div>
        <p className="text-xs uppercase tracking-wider text-[#D7E2EA]/60 mb-1">
          {tile.issuer}
        </p>
        <h3 className="text-xl font-bold uppercase tracking-tight text-[#D7E2EA]">
          {tile.title}
        </h3>
      </div>

      <div className="flex flex-wrap gap-2">
        {tile.highlights?.map((item) => (
          <span
            key={item}
            className="text-[11px] px-2.5 py-1 rounded-full bg-white/5 border border-[#D7E2EA]/15 text-[#D7E2EA]/80"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
};

export const MarqueeSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const sectionTop = rect.top + window.scrollY;
      const nextOffset =
        (window.scrollY - sectionTop + window.innerHeight) * 0.3;
      setOffset(nextOffset);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-[#0C0C0C] pt-24 sm:pt-32 md:pt-40 pb-10 overflow-hidden"
    >
      <div className="flex flex-col gap-3">
        {/* Row 1: Moves RIGHT on scroll */}
        <div className="-ml-[2600px]">
          <div
            className="flex gap-3 w-max"
            style={{
              transform: `translateX(${offset - 200}px)`,
              willChange: 'transform',
            }}
          >
            {TRIPLED_ROW_1.map((tile, idx) => (
              <CertificateCard key={`r1-${idx}`} tile={tile} />
            ))}
          </div>
        </div>

        {/* Row 2: Moves LEFT on scroll */}
        <div className="-ml-[900px]">
          <div
            className="flex gap-3 w-max"
            style={{
              transform: `translateX(${-(offset - 200)}px)`,
              willChange: 'transform',
            }}
          >
            {TRIPLED_ROW_2.map((tile, idx) => (
              <CertificateCard key={`r2-${idx}`} tile={tile} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
