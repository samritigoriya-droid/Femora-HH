import React from 'react';
import { PageId } from '../types';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onOpenSpecialistFinder: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onOpenSpecialistFinder }) => {
  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6">
      {/* Hero Section */}
      <section className="py-8 md:py-14 flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
        <div className="flex-1 space-y-5 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-secondary-fixed/50 text-secondary border border-secondary-fixed-dim/40 rounded-full font-label-sm text-label-sm">
            <span className="material-symbols-outlined text-sm">health_and_safety</span>
            <span>Trusted Medical Information</span>
          </div>

          <h1 className="font-headline-xl-mobile md:font-headline-xl text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-on-surface leading-tight">
            Understanding Hormonal &amp; Reproductive Health
          </h1>

          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl leading-relaxed">
            Reliable, compassionate information to help you recognize symptoms, understand your biological rhythm, and take informed steps toward holistic well-being.
          </p>

          <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
            <button
              onClick={() => onNavigate('symptoms')}
              className="bg-primary-container text-white font-label-md text-label-md px-6 py-3.5 rounded-full hover:bg-primary transition-all duration-200 shadow-[0_4px_14px_rgba(156,39,84,0.25)] flex items-center justify-center gap-2 active:scale-95"
            >
              <span className="material-symbols-outlined text-base">analytics</span>
              Explore Health Symptoms
            </button>
            <button
              onClick={onOpenSpecialistFinder}
              className="bg-surface-container hover:bg-surface-container-high text-on-surface font-label-md text-label-md px-6 py-3.5 rounded-full transition-colors flex items-center justify-center gap-2 border border-outline-variant/30 active:scale-95"
            >
              <span className="material-symbols-outlined text-base text-primary">stethoscope</span>
              Find the Right Specialist
            </button>
          </div>
        </div>

        {/* Hero Visual */}
        <div className="flex-1 w-full mt-4 lg:mt-0">
          <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] rounded-2xl overflow-hidden shadow-[0_12px_36px_rgba(48,48,49,0.1)] border border-outline-variant/30 group">
            <img
              src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=1200"
              alt="Medical professional consulting with patient in modern serene clinical space"
              className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-4 left-4 right-4 bg-surface/90 backdrop-blur-md p-3.5 rounded-xl border border-white/50 flex items-center justify-between shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-tertiary-fixed text-tertiary flex items-center justify-center">
                  <span className="material-symbols-outlined text-xl">verified</span>
                </div>
                <div>
                  <p className="text-xs font-semibold text-on-surface">Physician-Reviewed Guidance</p>
                  <p className="text-[11px] text-outline">Updated with current clinical protocols</p>
                </div>
              </div>
              <button
                onClick={() => onNavigate('diagnosis')}
                className="text-xs font-semibold text-primary hover:underline flex items-center gap-0.5"
              >
                View Tests <span className="material-symbols-outlined text-xs">arrow_forward</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Common Focus Areas (Bento Grid) */}
      <section className="py-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 gap-2">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-primary">
              Core Disciplines
            </span>
            <h2 className="font-headline-md text-2xl sm:text-3xl font-bold text-on-surface mt-1">
              Common Health Focus Areas
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-outline max-w-md">
            Click on any focus area to access clinical definitions, diagnostic pathways, and lifestyle management guides.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-gutter">
          {/* Main Large Bento Item */}
          <div
            onClick={() => onNavigate('reproductive-guide')}
            className="bg-surface-container-low rounded-2xl p-6 sm:p-8 flex flex-col justify-between hover:shadow-[0_12px_30px_rgba(124,9,61,0.08)] border border-outline-variant/30 hover:border-primary-fixed-dim/60 transition-all duration-300 md:col-span-2 row-span-2 cursor-pointer group"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-primary-fixed/40 text-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                <span
                  className="material-symbols-outlined text-3xl"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  water_drop
                </span>
              </div>
              <div className="space-y-2">
                <span className="text-xs font-semibold text-primary tracking-wide uppercase">
                  Featured Pillar
                </span>
                <h3 className="font-headline-md text-2xl font-bold text-on-surface group-hover:text-primary transition-colors">
                  Menstrual &amp; Reproductive Health
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                  Understanding irregular cycles, managing acute or chronic pelvic pain, and recognizing when symptoms require specialized medical attention. Comprehensive guidance on PCOS, endometriosis, uterine fibroids, and ovarian cysts.
                </p>
              </div>

              {/* Tag pills */}
              <div className="flex flex-wrap gap-2 pt-2">
                {['Endometriosis Care', 'PCOS & Ovulation', 'Uterine Fibroids', 'Pelvic Pain Therapy'].map((pill) => (
                  <span
                    key={pill}
                    className="text-xs px-2.5 py-1 rounded-full bg-surface-container-lowest text-on-surface-variant border border-outline-variant/30 font-medium"
                  >
                    {pill}
                  </span>
                ))}
              </div>
            </div>

            <button className="text-primary font-label-md text-label-md flex items-center gap-1.5 mt-8 hover:text-primary-container self-start group-hover:translate-x-1 transition-all">
              <span>Explore Reproductive Health Guide</span>
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </button>
          </div>

          {/* Bento Item 2 */}
          <div
            onClick={() => onNavigate('hormonal-guide')}
            className="bg-primary-fixed/20 border border-primary-fixed-dim/30 rounded-2xl p-6 flex flex-col justify-between hover:shadow-[0_12px_30px_rgba(124,9,61,0.08)] transition-all duration-300 cursor-pointer group"
          >
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-white text-secondary flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                <span
                  className="material-symbols-outlined text-2xl"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  psychology
                </span>
              </div>
              <h3 className="font-headline-md text-xl font-bold text-on-surface group-hover:text-primary transition-colors">
                Hormonal Balance &amp; Thyroid
              </h3>
              <p className="font-body-md text-sm text-on-surface-variant leading-relaxed">
                Discover how thyroid hormone variations, cortisol surges, and estrogen fluctuations impact your energy, metabolism, and emotional stability.
              </p>
            </div>
            <span className="text-xs font-semibold text-primary flex items-center gap-1 mt-6 group-hover:underline">
              Read Hormonal Guide <span className="material-symbols-outlined text-xs">arrow_forward</span>
            </span>
          </div>

          {/* Bento Item 3 */}
          <div
            onClick={() => onNavigate('treatment')}
            className="bg-secondary-fixed/25 border border-secondary-fixed-dim/30 rounded-2xl p-6 flex flex-col justify-between hover:shadow-[0_12px_30px_rgba(124,9,61,0.08)] transition-all duration-300 cursor-pointer group"
          >
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-white text-primary-container flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                <span
                  className="material-symbols-outlined text-2xl"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  family_restroom
                </span>
              </div>
              <h3 className="font-headline-md text-xl font-bold text-on-surface group-hover:text-primary transition-colors">
                Fertility, Family &amp; Care Plans
              </h3>
              <p className="font-body-md text-sm text-on-surface-variant leading-relaxed">
                Guidance on preconception readiness, fertility challenges, semen analysis, and tailored medical or lifestyle treatment pathways.
              </p>
            </div>
            <span className="text-xs font-semibold text-primary flex items-center gap-1 mt-6 group-hover:underline">
              Explore Care Pathways <span className="material-symbols-outlined text-xs">arrow_forward</span>
            </span>
          </div>
        </div>
      </section>

      {/* Cycle Phase & Biological Rhythm Interactive Banner (Design System Component) */}
      <section className="py-8 my-4 bg-gradient-to-br from-surface-container-low via-surface-bright to-primary-fixed/20 rounded-3xl p-6 sm:p-8 border border-outline-variant/30">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-3 max-w-xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-primary">
              Biological Rhythm &amp; Biomarkers
            </span>
            <h3 className="text-2xl font-bold text-on-surface">
              Track Your Cyclical Rhythm with Dignity
            </h3>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              Femora embraces women's health through warm, restorative minimalism. Learn how your follicular, ovulatory, and luteal phases drive metabolism, mood, and cognitive vitality.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 text-center text-xs">
              <div className="p-2.5 rounded-xl bg-white/80 border border-primary-fixed-dim/30">
                <span className="block font-bold text-primary">Menstrual</span>
                <span className="text-[11px] text-outline">Days 1–5</span>
              </div>
              <div className="p-2.5 rounded-xl bg-white/80 border border-primary-fixed-dim/30">
                <span className="block font-bold text-secondary">Follicular</span>
                <span className="text-[11px] text-outline">Days 6–13</span>
              </div>
              <div className="p-2.5 rounded-xl bg-white/80 border border-tertiary-fixed-dim/40">
                <span className="block font-bold text-tertiary">Ovulatory</span>
                <span className="text-[11px] text-outline">Days 14–16</span>
              </div>
              <div className="p-2.5 rounded-xl bg-white/80 border border-outline-variant/30">
                <span className="block font-bold text-on-surface-variant">Luteal</span>
                <span className="text-[11px] text-outline">Days 17–28</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => onNavigate('symptoms')}
              className="px-5 py-3 rounded-full bg-primary text-white text-xs font-semibold hover:bg-primary-container transition-all shadow-sm flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-base">check_circle</span>
              Start Symptom Check
            </button>
            <button
              onClick={() => onNavigate('faqs')}
              className="px-5 py-3 rounded-full bg-white text-on-surface text-xs font-semibold hover:bg-surface-container transition-colors border border-outline-variant/30 flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-base">help</span>
              Read Patient FAQs
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
