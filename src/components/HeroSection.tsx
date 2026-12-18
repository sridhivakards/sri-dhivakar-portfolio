import React from 'react';
import { ContactButton } from './ContactButton';
import { FadeIn } from './FadeIn';
import { Magnet } from './Magnet';

interface HeroSectionProps {
  onContactClick: () => void;
}

const LINKEDIN_URL = 'https://www.linkedin.com/in/sri-dhivakar-ds/';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Internships', href: '#internships' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: LINKEDIN_URL },
];

export const HeroSection: React.FC<HeroSectionProps> = ({ onContactClick }) => {
  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (href === '#contact') {
      e.preventDefault();
      onContactClick();
    }
  };

  return (
    <section
      className="relative h-screen flex flex-col justify-between bg-[#0C0C0C]"
      style={{ overflowX: 'clip' }}
    >
      {/* Top Navbar + Massive Hero Heading */}
      <div className="relative z-20">
        <FadeIn delay={0} y={-20} as="nav">
          <div className="flex items-center justify-between px-6 md:px-10 pt-6 md:pt-8">
            {NAV_LINKS.map((link) => {
              const isExternal = link.href.startsWith('http');
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] transition-opacity duration-200 hover:opacity-70"
                >
                  {link.label}
                </a>
              );
            })}
          </div>
        </FadeIn>

        <div className="overflow-hidden px-3 sm:px-6 md:px-8">
          <FadeIn delay={0.15} y={40}>
            <h1 className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap w-full text-center text-[8vw] sm:text-[8.4vw] md:text-[8.8vw] lg:text-[9.2vw] mt-6 sm:mt-4 md:-mt-2 select-none">
              Hi, i&apos;m sri dhivakar
            </h1>
          </FadeIn>
        </div>
      </div>

      {/* Centered Magnetic Hero Portrait */}
      <div className="absolute left-1/2 -translate-x-1/2 z-10 w-[250px] sm:w-[300px] md:w-[360px] lg:w-[460px] xl:w-[520px] top-1/2 -translate-y-1/2 sm:top-auto sm:translate-y-0 sm:bottom-0 pointer-events-auto">
        <FadeIn delay={0.6} y={30}>
          <Magnet
            padding={150}
            strength={3}
            activeTransition="transform 0.3s ease-out"
            inactiveTransition="transform 0.6s ease-in-out"
            className="w-full"
          >
            <div className="relative w-full">
              <img
                src="/portrait.jpg"
                alt="Sri Dhivakar"
                className="w-full aspect-[4/4.5] sm:aspect-[4/4.2] object-cover object-top select-none"
                style={{
                  maskImage:
                    'radial-gradient(ellipse 68% 76% at 50% 45%, black 38%, transparent 90%)',
                  WebkitMaskImage:
                    'radial-gradient(ellipse 68% 76% at 50% 45%, black 38%, transparent 90%)',
                }}
              />
            </div>
          </Magnet>
        </FadeIn>
      </div>

      {/* Bottom Bar */}
      <div className="relative z-20 flex justify-between items-end px-6 md:px-10 pb-7 sm:pb-8 md:pb-10">
        <FadeIn delay={0.35} y={20}>
          <p
            className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[160px] sm:max-w-[220px] md:max-w-[260px]"
            style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}
          >
            aspiring data scientist crafting ml pipelines &amp; full-stack ai apps
          </p>
        </FadeIn>

        <FadeIn delay={0.5} y={20}>
          <ContactButton href={LINKEDIN_URL} />
        </FadeIn>
      </div>
    </section>
  );
};
