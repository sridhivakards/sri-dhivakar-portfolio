import React from 'react';
import { FadeIn } from './FadeIn';

interface InternshipItem {
  number: string;
  role: string;
  company: string;
  description: string;
}

const INTERNSHIPS: InternshipItem[] = [
  {
    number: '01',
    role: 'Data Analytics Intern',
    company: 'NoviTech R&D Pvt Ltd',
    description:
      'Performed data cleaning, exploratory data analysis (EDA), and visualization across structured datasets using Python, SQL, and Microsoft Excel. Built analytical reports and dashboards to surface key metrics and support business decision-making.',
  },
  {
    number: '02',
    role: 'Data Analytics Intern',
    company: 'New Technology Career Solutions',
    description:
      'Executed data preprocessing and machine learning workflows using Python. Applied Pandas, NumPy, and Matplotlib for quantitative analysis, trend inspection, and data visualization.',
  },
];

export const ServicesSection: React.FC = () => {
  return (
    <section
      id="internships"
      className="bg-[#FFFFFF] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 pb-28 sm:pb-36 md:pb-44"
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="text-[#0C0C0C] font-black uppercase text-center leading-none tracking-tight mb-16 sm:mb-20 md:mb-28"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Internships
        </h2>
      </FadeIn>

      <div className="max-w-5xl mx-auto">
        {INTERNSHIPS.map((item, i) => (
          <FadeIn key={item.number} delay={i * 0.1} y={30}>
            <div
              className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-10 md:gap-16 py-8 sm:py-10 md:py-12"
              style={{
                borderTop:
                  i === 0 ? '1px solid rgba(12, 12, 12, 0.15)' : undefined,
                borderBottom: '1px solid rgba(12, 12, 12, 0.15)',
              }}
            >
              <span
                className="font-black text-[#0C0C0C] leading-none shrink-0 sm:w-[180px] md:w-[230px]"
                style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
              >
                {item.number}
              </span>

              <div className="flex flex-col gap-2 sm:gap-3">
                <span className="text-xs sm:text-sm uppercase tracking-widest text-[#0C0C0C]/60 font-medium">
                  {item.company}
                </span>
                <h3
                  className="font-medium uppercase text-[#0C0C0C] leading-tight"
                  style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
                >
                  {item.role}
                </h3>
                <p
                  className="font-light leading-relaxed max-w-2xl text-[#0C0C0C] opacity-60"
                  style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}
                >
                  {item.description}
                </p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
};
