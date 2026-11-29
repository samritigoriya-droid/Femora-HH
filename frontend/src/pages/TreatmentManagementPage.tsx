import React, { useState } from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { PageId } from '../types';

interface TreatmentManagementPageProps {
  onNavigate: (page: PageId) => void;
  onOpenSpecialistFinder: () => void;
}

interface ProtocolGoal {
  id: string;
  name: string;
  icon: string;
  lifestyle: string[];
  nutrition: string[];
  clinical: string[];
}

const CARE_GOALS: ProtocolGoal[] = [
  {
    id: 'cycle',
    name: 'Cycle Regularity & Ovulation',
    icon: 'calendar_month',
    lifestyle: [
      'Circadian alignment: Morning outdoor sunlight exposure within 30 minutes of waking.',
      'Stress buffering: Low-intensity restorative yoga or Pilates during the luteal phase.',
      'Sleep target: 8 continuous hours in a cool, dark room to protect melatonin-ovulation axis.'
    ],
    nutrition: [
      'Inositol supplementation (40:1 Myo- to D-Chiro-Inositol) for ovulatory signaling.',
      'Blood sugar balancing: Minimum 30g protein at breakfast with complex fiber.',
      'Seed cycling: Flax/pumpkin seeds in days 1–14; sesame/sunflower seeds in days 15–28.'
    ],
    clinical: [
      'Baseline Day 3 FSH, LH, and Estradiol hormone blood draw.',
      'Transvaginal ultrasound to evaluate follicular development and antral follicle count.',
      'Discuss cyclic oral micronized progesterone for luteal phase support.'
    ]
  },
  {
    id: 'pain',
    name: 'Pelvic Pain & Endometriosis',
    icon: 'personal_injury',
    lifestyle: [
      'Pelvic floor physical therapy to down-train hypertonic, guarded pelvic floor musculature.',
      'Gentle diaphragm breathing and somatic pacing during pain flares.',
      'Castor oil packs and infrared heat therapy to promote regional blood circulation.'
    ],
    nutrition: [
      'Anti-inflammatory Mediterranean protocol rich in omega-3 fatty acids (EPA/DHA).',
      'Curcumin phytosome and N-acetyl cysteine (NAC) to dampen inflammatory cytokines.',
      'Minimizing ultra-processed foods, refined seed oils, and alcohol.'
    ],
    clinical: [
      'Consultation with a Fellowship-trained minimally invasive gynecologic surgeon (MIGS).',
      'High-resolution pelvic MRI with specialized endometriosis protocol.',
      'Discuss progestin-only therapies or GnRH receptor antagonists.'
    ]
  },
  {
    id: 'metabolic',
    name: 'Thyroid, Metabolism & Energy',
    icon: 'bolt',
    lifestyle: [
      'Resistance strength training 3x/week to enhance muscle glucose uptake and insulin sensitivity.',
      'Post-prandial 10-minute walks immediately after meals.',
      'Avoid high-intensity endurance cardio during acute adrenal/thyroid burnout.'
    ],
    nutrition: [
      'Trace minerals: Selenium (200 mcg) and Zinc for conversion of T4 into active T3.',
      'Fiber first meal sequencing: Vegetables before starches to blunt glucose spikes.',
      'Berberine or Alpha Lipoic Acid for cellular insulin sensitization under guidance.'
    ],
    clinical: [
      'Complete thyroid panel: TSH, Free T3, Free T4, and Thyroid Peroxidase Antibodies (TPOAb).',
      'HOMA-IR fasting insulin and fasting glucose calculation.',
      'Ferritin and Vitamin D level optimization.'
    ]
  },
  {
    id: 'fertility',
    name: 'Preconception & Fertility Optimization',
    icon: 'family_restroom',
    lifestyle: [
      'Basal body temperature (BBT) and cervical mucus tracking for accurate fertile window timing.',
      'Toxin reduction: Transitioning to glass storage and phthalate-free personal care.',
      'Partner wellness: Scrotal temperature moderation and avoidance of saunas/hot tubs.'
    ],
    nutrition: [
      'Active Methylfolate (L-5-MTHF) and comprehensive prenatal multi.',
      'Coenzyme Q10 (Ubiquinol 400–600mg) for mitochondrial and oocyte energy.',
      'Antioxidant cocktail (L-Carnitine, Vitamin C & E) for sperm DNA integrity.'
    ],
    clinical: [
      'Comprehensive Semen Analysis conducted concurrently for male partner.',
      'Anti-Müllerian Hormone (AMH) and antral follicle reserve assessment.',
      'Saline Infusion Sonohysterogram (SIS) to verify uterine cavity patency.'
    ]
  }
];

export const TreatmentManagementPage: React.FC<TreatmentManagementPageProps> = ({
  onNavigate,
  onOpenSpecialistFinder,
}) => {
  const [selectedGoalId, setSelectedGoalId] = useState<string>('cycle');
  const activeGoal = CARE_GOALS.find((g) => g.id === selectedGoalId) || CARE_GOALS[0];

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6">
      <Breadcrumbs
        currentCategory="Guides"
        currentPageTitle="Treatment & Management"
        onNavigate={onNavigate}
      />

      {/* Header */}
      <section className="mb-8 space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-secondary-fixed/50 text-secondary border border-secondary-fixed-dim/40 rounded-full font-label-sm text-label-sm">
          <span className="material-symbols-outlined text-sm">healing</span>
          Care Pathways
        </div>

        <h1 className="font-headline-xl text-3xl sm:text-4xl lg:text-5xl font-bold text-on-surface tracking-tight">
          Treatment &amp; Management
        </h1>

        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl leading-relaxed">
          A personalized, integrative approach to your long-term well-being. Explore evidence-backed pathways spanning foundational lifestyle modifications, clinical nutrition, pharmacological therapies, and surgical options tailored to your biological profile.
        </p>

        {/* Personalized Plan CTA Card */}
        <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-primary-fixed/30 via-surface-container to-secondary-fixed/30 border border-primary-fixed-dim/40 shadow-soft flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-wider">
              <span className="material-symbols-outlined text-base">clinical_notes</span>
              Your Personalized Plan Awaits
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-on-surface">
              Collaborate With an Expert Health Team
            </h3>
            <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
              Connect with a specialized reproductive endocrinologist, gynecologist, or functional practitioner to build a targeted roadmap aligned with your unique biomarkers and lifestyle.
            </p>
          </div>

          <button
            onClick={onOpenSpecialistFinder}
            className="w-full md:w-auto px-6 py-3.5 bg-primary-container text-white rounded-full font-label-md text-label-md hover:bg-primary transition-all duration-200 flex items-center justify-center gap-2 shadow-md shrink-0 active:scale-95"
          >
            <span className="material-symbols-outlined text-base">stethoscope</span>
            Find a Specialist
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </button>
        </div>
      </section>

      {/* 4 Pillars of Treatment Pathways Grid */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-on-surface mb-6 flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-2xl">account_tree</span>
          Core Treatment Pathways
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Pathway 1 */}
          <div className="bg-surface-container-low rounded-2xl p-6 border border-outline-variant/30 hover:shadow-soft transition-all space-y-3">
            <div className="w-10 h-10 rounded-xl bg-tertiary-fixed text-tertiary flex items-center justify-center">
              <span className="material-symbols-outlined text-xl">directions_run</span>
            </div>
            <h3 className="text-lg font-bold text-on-surface">Lifestyle Modifications</h3>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Foundational therapies including nervous system regulation, sleep hygiene protocols, circadian rhythm syncing, and mindful physical movement practices.
            </p>
            <ul className="text-[11px] text-outline space-y-1 pt-2 border-t border-outline-variant/20">
              <li>• Somatic stress reduction</li>
              <li>• Targeted resistance exercise</li>
              <li>• Circadian light entrainment</li>
            </ul>
          </div>

          {/* Pathway 2 */}
          <div className="bg-surface-container-low rounded-2xl p-6 border border-outline-variant/30 hover:shadow-soft transition-all space-y-3">
            <div className="w-10 h-10 rounded-xl bg-secondary-fixed text-secondary flex items-center justify-center">
              <span className="material-symbols-outlined text-xl">nutrition</span>
            </div>
            <h3 className="text-lg font-bold text-on-surface">Nutritional Support</h3>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Targeted dietary adjustments, anti-inflammatory whole-food frameworks, and evidence-supported supplementation to nurture optimal endocrine synthesis.
            </p>
            <ul className="text-[11px] text-outline space-y-1 pt-2 border-t border-outline-variant/20">
              <li>• Blood glucose stabilization</li>
              <li>• Essential fatty acids &amp; minerals</li>
              <li>• Hepatic estrogen clearance</li>
            </ul>
          </div>

          {/* Pathway 3 */}
          <div className="bg-surface-container-low rounded-2xl p-6 border border-outline-variant/30 hover:shadow-soft transition-all space-y-3">
            <div className="w-10 h-10 rounded-xl bg-primary-fixed text-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-xl">medication</span>
            </div>
            <h3 className="text-lg font-bold text-on-surface">Pharmacological Therapies</h3>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Prescription interventions formulated to relieve acute symptoms and rectify physiological deficiencies safely under physician oversight.
            </p>
            <div className="flex flex-wrap gap-1.5 pt-2">
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-white text-primary border border-outline-variant/20">
                Hormonal (HRT, Progestins)
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-white text-secondary border border-outline-variant/20">
                Metabolic (Metformin)
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-white text-tertiary border border-outline-variant/20">
                Fertility (Letrozole, Clomid)
              </span>
            </div>
          </div>

          {/* Pathway 4 */}
          <div className="bg-surface-container-low rounded-2xl p-6 border border-outline-variant/30 hover:shadow-soft transition-all space-y-3">
            <div className="w-10 h-10 rounded-xl bg-surface-container-high text-on-surface flex items-center justify-center">
              <span className="material-symbols-outlined text-xl">healing</span>
            </div>
            <h3 className="text-lg font-bold text-on-surface">Surgical Interventions</h3>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Minimally invasive and specialized procedures indicated when conservative medical management is insufficient for anatomical relief.
            </p>
            <ul className="text-[11px] text-outline space-y-1 pt-2 border-t border-outline-variant/20">
              <li>• Laparoscopic endometriosis excision</li>
              <li>• Hysteroscopic myomectomy</li>
              <li>• Ovarian cystectomy</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Interactive Personal Care Protocol Explorer */}
      <section className="bg-surface-container-lowest rounded-3xl p-6 sm:p-8 border border-outline-variant/30 shadow-card mb-8">
        <div className="mb-6 space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-primary">
            Interactive Blueprint
          </span>
          <h2 className="text-2xl font-bold text-on-surface">
            Explore Care Protocols by Health Focus
          </h2>
          <p className="text-xs sm:text-sm text-outline">
            Select your primary health objective to inspect evidence-based lifestyle, nutrition, and clinical questions.
          </p>
        </div>

        {/* Goal Selector Buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
          {CARE_GOALS.map((goal) => {
            const isSelected = selectedGoalId === goal.id;
            return (
              <button
                key={goal.id}
                onClick={() => setSelectedGoalId(goal.id)}
                className={`p-3.5 rounded-xl border text-left transition-all flex flex-col justify-between gap-3 ${
                  isSelected
                    ? 'bg-primary-container text-white border-primary shadow-sm'
                    : 'bg-surface-container-low text-on-surface hover:bg-surface-container border-outline-variant/30'
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                    isSelected ? 'bg-white/20 text-white' : 'bg-primary-fixed/40 text-primary'
                  }`}
                >
                  <span className="material-symbols-outlined text-lg">{goal.icon}</span>
                </div>
                <span className="text-xs sm:text-sm font-semibold">{goal.name}</span>
              </button>
            );
          })}
        </div>

        {/* Active Protocol Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-surface-container-low p-6 rounded-2xl border border-outline-variant/30 animate-in fade-in duration-200">
          {/* Lifestyle */}
          <div className="space-y-3 bg-white p-4 rounded-xl border border-outline-variant/20">
            <h4 className="text-xs font-bold uppercase tracking-wider text-tertiary flex items-center gap-1.5">
              <span className="material-symbols-outlined text-sm">spa</span>
              Daily Lifestyle Protocol
            </h4>
            <ul className="space-y-2 text-xs text-on-surface-variant leading-relaxed">
              {activeGoal.lifestyle.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-tertiary text-sm shrink-0">
                    check
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Nutrition */}
          <div className="space-y-3 bg-white p-4 rounded-xl border border-outline-variant/20">
            <h4 className="text-xs font-bold uppercase tracking-wider text-secondary flex items-center gap-1.5">
              <span className="material-symbols-outlined text-sm">restaurant</span>
              Nutrition &amp; Supplements
            </h4>
            <ul className="space-y-2 text-xs text-on-surface-variant leading-relaxed">
              {activeGoal.nutrition.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-secondary text-sm shrink-0">
                    check
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Clinical */}
          <div className="space-y-3 bg-white p-4 rounded-xl border border-outline-variant/20">
            <h4 className="text-xs font-bold uppercase tracking-wider text-primary flex items-center gap-1.5">
              <span className="material-symbols-outlined text-sm">stethoscope</span>
              Doctor Discussion Topics
            </h4>
            <ul className="space-y-2 text-xs text-on-surface-variant leading-relaxed">
              {activeGoal.clinical.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-primary text-sm shrink-0">
                    check
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-outline-variant/20">
          <p className="text-xs text-outline">
            Always implement new supplements or therapies under the direct care of your doctor.
          </p>
          <button
            onClick={onOpenSpecialistFinder}
            className="px-5 py-2.5 rounded-full bg-primary text-white text-xs font-semibold hover:bg-primary-container transition-colors shadow-sm flex items-center gap-1.5"
          >
            <span className="material-symbols-outlined text-sm">medical_services</span>
            Review with a Specialist
          </button>
        </div>
      </section>
    </div>
  );
};
