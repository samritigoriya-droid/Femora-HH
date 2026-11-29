import React, { useState } from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { FAQS_LIST } from '../data/healthData';
import { PageId } from '../types';

interface FaqsResourcesPageProps {
  onNavigate: (page: PageId) => void;
  onOpenSpecialistFinder: () => void;
}

export const FaqsResourcesPage: React.FC<FaqsResourcesPageProps> = ({
  onNavigate,
  onOpenSpecialistFinder,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [expandedFaqId, setExpandedFaqId] = useState<string | null>('faq-1');
  const [resourceModal, setResourceModal] = useState<string | null>(null);

  const categories = ['All', 'Hormones', 'Women\'s Health', 'Men\'s Health', 'Fertility', 'Treatments'];

  const filteredFaqs = FAQS_LIST.filter((faq) => {
    const matchesSearch =
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = selectedCategory === 'All' || faq.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const toggleAccordion = (id: string) => {
    setExpandedFaqId(expandedFaqId === id ? null : id);
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6">
      <Breadcrumbs
        currentCategory="Resources"
        currentPageTitle="FAQs & Library"
        onNavigate={onNavigate}
      />

      {/* Hero Header */}
      <section className="mb-10 space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary-fixed/40 text-primary border border-primary-fixed-dim/40 rounded-full font-label-sm text-label-sm">
          <span className="material-symbols-outlined text-sm">menu_book</span>
          Clinical Knowledge Base
        </div>

        <h1 className="font-headline-xl text-3xl sm:text-4xl lg:text-5xl font-bold text-on-surface tracking-tight">
          Knowledge is care.
        </h1>

        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl leading-relaxed">
          Find clear, compassionate, and physician-reviewed answers to your health questions. Explore our clinical library to deepen your understanding of your hormones, cycles, and treatments.
        </p>

        {/* Search Input Bar */}
        <div className="relative max-w-2xl pt-2">
          <span className="material-symbols-outlined absolute left-4 top-[22px] text-outline text-xl">
            search
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search questions by keyword (e.g. PCOS, testing, cortisol, fertility)..."
            className="w-full pl-12 pr-4 py-3.5 bg-surface-container-lowest rounded-2xl border border-outline-variant/40 shadow-sm text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-4 top-[22px] text-outline hover:text-on-surface"
            >
              <span className="material-symbols-outlined text-sm">close</span>
            </button>
          )}
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 pt-2 no-scrollbar text-xs">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`whitespace-nowrap px-4 py-2 rounded-full font-semibold transition-all ${
                selectedCategory === cat
                  ? 'bg-primary-container text-white shadow-sm'
                  : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container border border-outline-variant/30'
              }`}
            >
              {cat === 'All' ? 'All Questions' : cat}
            </button>
          ))}
        </div>
      </section>

      {/* Accordion FAQ List */}
      <section className="mb-14 space-y-4">
        <h2 className="text-2xl font-bold text-on-surface flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-2xl">help</span>
          Common Questions ({filteredFaqs.length})
        </h2>

        {filteredFaqs.length === 0 ? (
          <div className="bg-surface-container-low rounded-2xl p-8 text-center text-outline">
            <span className="material-symbols-outlined text-4xl mb-2">quiz</span>
            <p className="text-sm">No questions matched your search query. Try broadening your terms.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredFaqs.map((faq) => {
              const isExpanded = expandedFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`bg-surface-container-low rounded-2xl border transition-all duration-200 overflow-hidden ${
                    isExpanded
                      ? 'border-primary-fixed-dim/60 shadow-soft bg-white'
                      : 'border-outline-variant/30 hover:border-outline-variant/60'
                  }`}
                >
                  <button
                    onClick={() => toggleAccordion(faq.id)}
                    className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                    aria-expanded={isExpanded}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-semibold uppercase tracking-wider text-outline px-2 py-0.5 rounded-md bg-surface-container">
                        {faq.category}
                      </span>
                      <h3 className="text-base font-semibold text-on-surface">{faq.question}</h3>
                    </div>
                    <span
                      className={`material-symbols-outlined text-primary text-xl transition-transform duration-200 shrink-0 ${
                        isExpanded ? 'rotate-180' : ''
                      }`}
                    >
                      expand_more
                    </span>
                  </button>

                  {isExpanded && (
                    <div className="px-6 pb-6 pt-1 text-sm text-on-surface-variant leading-relaxed border-t border-outline-variant/15 animate-in fade-in duration-200">
                      <p>{faq.answer}</p>
                      <div className="mt-4 pt-3 border-t border-outline-variant/10 flex items-center justify-between text-xs text-outline">
                        <span>Reviewed by Clinical Board</span>
                        <button
                          onClick={onOpenSpecialistFinder}
                          className="text-primary font-semibold hover:underline"
                        >
                          Ask a Specialist →
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Featured Clinical Library */}
      <section className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-primary">
              Resources &amp; Toolkits
            </span>
            <h2 className="text-2xl font-bold text-on-surface mt-1">Featured Library</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Card 1: Guide */}
          <div
            onClick={() =>
              setResourceModal('Understanding Thyroid Health: A Comprehensive Clinical Overview')
            }
            className="bg-surface-container-low rounded-2xl p-6 border border-outline-variant/30 hover:border-primary-fixed-dim/60 hover:shadow-soft transition-all cursor-pointer flex flex-col justify-between group"
          >
            <div className="space-y-3">
              <span className="text-[10px] font-bold uppercase tracking-wider text-primary bg-primary-fixed/40 px-2 py-0.5 rounded-md inline-block">
                Clinical Guide
              </span>
              <h3 className="text-lg font-bold text-on-surface group-hover:text-primary transition-colors">
                Understanding Thyroid Health
              </h3>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                A comprehensive overview of thyroid hormone metabolism, TSH vs. Free T3/T4 differences, and autoimmune triggers.
              </p>
            </div>
            <span className="text-xs font-semibold text-primary flex items-center gap-1 mt-6 group-hover:underline">
              Read Guide <span className="material-symbols-outlined text-xs">arrow_forward</span>
            </span>
          </div>

          {/* Card 2: Interactive Symptom Checker */}
          <div
            onClick={() => onNavigate('symptoms')}
            className="bg-primary-fixed/20 border border-primary-fixed-dim/40 rounded-2xl p-6 hover:shadow-soft transition-all cursor-pointer flex flex-col justify-between group"
          >
            <div className="space-y-3">
              <div className="w-9 h-9 rounded-xl bg-white text-primary flex items-center justify-center shadow-xs">
                <span className="material-symbols-outlined text-lg">vital_signs</span>
              </div>
              <h3 className="text-lg font-bold text-on-surface group-hover:text-primary transition-colors">
                Interactive Symptom Checker
              </h3>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                Not sure what your body is signaling? Use our interactive triage tool to identify correlated endocrine patterns.
              </p>
            </div>
            <span className="text-xs font-semibold text-primary flex items-center gap-1 mt-6 group-hover:underline">
              Start Checking <span className="material-symbols-outlined text-xs">arrow_forward</span>
            </span>
          </div>

          {/* Card 3: Article */}
          <div
            onClick={() => setResourceModal('Nutrition & Hormones: The Blood Sugar Balance Connection')}
            className="bg-surface-container-low rounded-2xl p-6 border border-outline-variant/30 hover:border-primary-fixed-dim/60 hover:shadow-soft transition-all cursor-pointer flex flex-col justify-between group"
          >
            <div className="space-y-3">
              <span className="text-[10px] font-bold uppercase tracking-wider text-secondary bg-secondary-fixed/40 px-2 py-0.5 rounded-md inline-block">
                Article
              </span>
              <h3 className="text-lg font-bold text-on-surface group-hover:text-primary transition-colors">
                Nutrition &amp; Hormones
              </h3>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                Explore the metabolic connections between blood sugar spikes, morning cortisol, estrogen clearance, and cycle cramps.
              </p>
            </div>
            <span className="text-xs font-semibold text-primary flex items-center gap-1 mt-6 group-hover:underline">
              Read Article <span className="material-symbols-outlined text-xs">arrow_forward</span>
            </span>
          </div>

          {/* Card 4: Protocol Guide */}
          <div
            onClick={() =>
              setResourceModal('Stress & Hormonal Regulation: Vagus Nerve & Sleep Pacing')
            }
            className="bg-surface-container-low rounded-2xl p-6 border border-outline-variant/30 hover:border-primary-fixed-dim/60 hover:shadow-soft transition-all cursor-pointer flex flex-col justify-between group"
          >
            <div className="space-y-3">
              <span className="text-[10px] font-bold uppercase tracking-wider text-tertiary bg-tertiary-fixed px-2 py-0.5 rounded-md inline-block">
                Protocol
              </span>
              <h3 className="text-lg font-bold text-on-surface group-hover:text-primary transition-colors">
                Stress Management Techniques
              </h3>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                Evidence-based somatic practices, vagal nerve stimulation, and circadian rhythm entrainment to calm the hypothalamic-pituitary-adrenal axis.
              </p>
            </div>
            <span className="text-xs font-semibold text-primary flex items-center gap-1 mt-6 group-hover:underline">
              View Protocol <span className="material-symbols-outlined text-xs">arrow_forward</span>
            </span>
          </div>
        </div>
      </section>

      {/* Resource Modal Preview */}
      {resourceModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          <div
            className="fixed inset-0 bg-inverse-surface/60 backdrop-blur-sm transition-opacity"
            onClick={() => setResourceModal(null)}
          />

          <div className="relative w-full max-w-xl bg-surface-container-lowest rounded-2xl shadow-elevated border border-outline-variant/40 overflow-hidden z-10 animate-in fade-in zoom-in-95 duration-200">
            <div className="bg-primary p-6 text-white flex items-center justify-between">
              <div>
                <span className="text-xs uppercase tracking-wider text-primary-fixed">
                  Clinical Resource Library
                </span>
                <h3 className="text-lg sm:text-xl font-bold">{resourceModal}</h3>
              </div>
              <button
                onClick={() => setResourceModal(null)}
                className="text-white/80 hover:text-white p-1 rounded-full"
              >
                <span className="material-symbols-outlined text-2xl">close</span>
              </button>
            </div>

            <div className="p-6 space-y-4 text-xs sm:text-sm text-on-surface-variant">
              <p className="leading-relaxed">
                This comprehensive clinical paper covers verified physiological mechanisms, diagnostic ranges, and nutritional protocols established by the American College of Obstetricians and Gynecologists (ACOG) and the Endocrine Society.
              </p>
              <div className="bg-surface-container-low p-4 rounded-xl border border-outline-variant/20 space-y-2">
                <span className="font-semibold text-on-surface block">Included in this download:</span>
                <ul className="space-y-1 list-disc list-inside">
                  <li>Detailed biomarker breakdown and lab interpretation intervals</li>
                  <li>Evidence-graded lifestyle and nutritional interventions</li>
                  <li>Printable 30-day symptom and cycle tracking journal</li>
                </ul>
              </div>

              <div className="pt-2 flex justify-end gap-3">
                <button
                  onClick={() => setResourceModal(null)}
                  className="px-4 py-2 text-xs font-semibold text-on-surface-variant hover:bg-surface-container rounded-full"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    alert('Resource downloaded successfully!');
                    setResourceModal(null);
                  }}
                  className="px-5 py-2.5 bg-primary-container text-white rounded-full text-xs font-semibold hover:bg-primary transition-colors flex items-center gap-1.5 shadow-sm"
                >
                  <span className="material-symbols-outlined text-sm">download</span>
                  Download PDF Guide
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
