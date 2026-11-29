export const initialSpecialists = [
  {
    id: 'spec-1',
    name: 'Dr. Elena Rostova, MD',
    title: 'Reproductive Endocrinologist & Infertility Specialist',
    specialty: 'Reproductive Endocrinology',
    category: 'Reproductive Endocrinology',
    hospital: 'Serene Women\'s Center & Metropolitan Hospital',
    rating: 4.9,
    reviewsCount: 148,
    availableNext: 'Tomorrow, 10:00 AM',
    avatar: 'https://images.unsplash.com/photo-1594824813576-4740f9261ff3?auto=format&fit=crop&q=80&w=300',
    tags: ['PCOS', 'IVF / Fertility', 'Recurrent Loss', 'Endometriosis'],
    telehealth: true,
    bio: 'Dual board-certified in Obstetrics & Gynecology and Reproductive Endocrinology. Specializes in ovulatory dysfunction, PCOS phenotypes, and fertility preservation.'
  },
  {
    id: 'spec-2',
    name: 'Dr. Marcus Vance, MD, FACOG',
    title: 'Minimally Invasive Gynecologic Surgeon',
    specialty: 'Advanced Gynecologic Surgery',
    category: 'Advanced Gynecologic Surgery',
    hospital: 'Center for Pelvic Health & Endometriosis',
    rating: 4.95,
    reviewsCount: 215,
    availableNext: 'Thursday, 2:30 PM',
    avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=300',
    tags: ['Endometriosis Excision', 'Fibroid Myomectomy', 'Chronic Pelvic Pain'],
    telehealth: true,
    bio: 'Fellowship-trained in minimally invasive gynecologic surgery (FMIGS) dedicated to surgical excision of deep infiltrating endometriosis and uterine-sparing myomectomy.'
  },
  {
    id: 'spec-3',
    name: 'Dr. Maya Lin, DO',
    title: 'Integrative & Functional Medicine Physician',
    specialty: 'Hormonal & Thyroid Health',
    category: 'Hormonal & Thyroid Health',
    hospital: 'Femora Integrative Endocrinology Clinic',
    rating: 4.88,
    reviewsCount: 94,
    availableNext: 'Friday, 11:15 AM',
    avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=300',
    tags: ['Hashimoto\'s', 'Perimenopause', 'Adrenal & Cortisol', 'Gut-Hormone Axis'],
    telehealth: true,
    bio: 'Focuses on root-cause endocrine balance, comprehensive thyroid optimization (Free T3/T4/TPO), and personalized nutritional support during hormonal transitions.'
  },
  {
    id: 'spec-4',
    name: 'Dr. Julian Thorne, MD',
    title: 'Clinical Andrologist & Male Fertility Specialist',
    specialty: 'Andrology & Male Reproductive Medicine',
    category: 'Andrology & Male Reproductive Medicine',
    hospital: 'Metropolitan Urology Institute',
    rating: 4.92,
    reviewsCount: 112,
    availableNext: 'Next Monday, 9:00 AM',
    avatar: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=300',
    tags: ['Semen Health', 'Varicocele', 'Low Testosterone', 'Couples Evaluation'],
    telehealth: true,
    bio: 'Dedicated male fertility specialist evaluating sperm parameters, endocrine signaling, varicocele microsurgery, and preconception optimization for partners.'
  }
];

export const initialSymptoms = [
  {
    id: 'sym-1',
    name: 'Irregular periods',
    icon: 'calendar_month',
    category: 'Menstrual',
    description: 'Cycles shorter than 21 days or longer than 35 days, or varying widely month-to-month.',
    relatedConditions: ['PCOS / PCOD', 'Thyroid Disorders', 'Perimenopause', 'Endometriosis']
  },
  {
    id: 'sym-2',
    name: 'Missed periods',
    icon: 'event_busy',
    category: 'Menstrual',
    description: 'Absence of menstruation for 3+ consecutive cycles (amenorrhea) outside of pregnancy.',
    relatedConditions: ['PCOS / PCOD', 'Thyroid Disorders', 'Hypothalamic Amenorrhea']
  },
  {
    id: 'sym-3',
    name: 'Heavy bleeding',
    icon: 'water_drop',
    category: 'Menstrual',
    description: 'Soaking through pads or tampons every hour for multiple hours, or bleeding over 7 days.',
    relatedConditions: ['Uterine Fibroids', 'Endometriosis', 'Adenomyosis', 'Hormonal Imbalance']
  },
  {
    id: 'sym-4',
    name: 'Pelvic pain',
    icon: 'personal_injury',
    category: 'Physical',
    description: 'Sharp, dull, or throbbing pain in the lower abdomen or pelvic region outside normal mild cramps.',
    relatedConditions: ['Endometriosis', 'Ovarian Cysts', 'Pelvic Pain Syndrome', 'Uterine Fibroids']
  },
  {
    id: 'sym-5',
    name: 'Fatigue & exhaustion',
    icon: 'battery_0_bar',
    category: 'Systemic',
    description: 'Persistent, unrefreshing tiredness not relieved by sleep; low vitality throughout the day.',
    relatedConditions: ['Thyroid Disorders', 'Insulin Resistance', 'Adrenal Dysfunction', 'Iron Deficiency']
  },
  {
    id: 'sym-6',
    name: 'Weight changes',
    icon: 'scale',
    category: 'Metabolic',
    description: 'Unexplained weight gain, difficulty losing weight despite diet, or sudden weight loss.',
    relatedConditions: ['PCOS / PCOD', 'Insulin Resistance', 'Thyroid Disorders']
  },
  {
    id: 'sym-7',
    name: 'Hair loss or excess hair',
    icon: 'face',
    category: 'Physical',
    description: 'Thinning scalp hair, male-pattern baldness, or hirsutism (unwanted hair on chin, chest, back).',
    relatedConditions: ['PCOS / PCOD', 'Hormonal Acne', 'Thyroid Disorders']
  },
  {
    id: 'sym-8',
    name: 'Adult cystic acne',
    icon: 'masks',
    category: 'Physical',
    description: 'Deep, tender cysts along the jawline, chin, and lower cheeks that flare before cycles.',
    relatedConditions: ['Hormonal Acne', 'PCOS / PCOD', 'Insulin Resistance']
  },
  {
    id: 'sym-9',
    name: 'Hot flashes & night sweats',
    icon: 'local_fire_department',
    category: 'Systemic',
    description: 'Sudden feeling of intense heat over chest and face, accompanied by flushing and perspiration.',
    relatedConditions: ['Perimenopause', 'Thyroid Disorders', 'Estrogen Fluctuation']
  },
  {
    id: 'sym-10',
    name: 'Low libido',
    icon: 'favorite_border',
    category: 'Mood',
    description: 'Noticeable or distressing decrease in sexual desire and responsiveness over months.',
    relatedConditions: ['Hormonal Imbalance', 'Thyroid Disorders', 'Perimenopause', 'Stress / High Cortisol']
  },
  {
    id: 'sym-11',
    name: 'Mood swings & anxiety',
    icon: 'psychology',
    category: 'Mood',
    description: 'Heightened emotional sensitivity, anxiety spikes, irritability, or premenstrual dysphoria.',
    relatedConditions: ['PMDD', 'Thyroid Disorders', 'Hormonal Imbalance', 'Progesterone Deficiency']
  },
  {
    id: 'sym-12',
    name: 'Brain fog & memory slips',
    icon: 'neurology',
    category: 'Systemic',
    description: 'Difficulty focusing, slow cognitive recall, or feeling mentally clouded during certain cycle phases.',
    relatedConditions: ['Thyroid Disorders', 'Perimenopause', 'Insulin Resistance']
  }
];

export const topicDatabase = [
  {
    id: 'thyroid',
    name: 'Thyroid Disorders',
    icon: 'water_drop',
    section: 'hormonal',
    category: 'Metabolic & Endocrine',
    definition: 'Conditions affecting the butterfly-shaped thyroid gland in your neck, leading to overproduction (hyperthyroidism) or underproduction (hypothyroidism) of vital metabolic hormones.',
    commonSymptoms: [
      'Chronic fatigue or unexplained rapid weight changes',
      'Extreme sensitivity to cold or heat',
      'Changes in resting heart rate and palpitations',
      'Dry skin, brittle nails, and diffuse hair thinning',
      'Sluggish digestion or persistent constipation'
    ],
    causes: 'Autoimmune conditions such as Hashimoto\'s thyroiditis or Graves\' disease, chronic systemic inflammation, iodine deficiency or excess, pituitary signaling anomalies, and thyroid nodules.',
    evaluation: 'Comprehensive thyroid blood panel including Serum TSH, Free T3, Free T4, and Thyroid Peroxidase Antibodies (TPOAb), complemented by high-resolution thyroid ultrasound.',
    treatment: 'Targeted bioidentical hormone replacement therapy (Levothyroxine, Liothyronine), antithyroid medications, anti-inflammatory nutrition, and mineral optimization (selenium, zinc).',
    warningText: 'Seek immediate clinical advice if you note a visible neck lump, persistent difficulty swallowing, hoarseness, or sudden resting heart rate changes over 100 bpm.'
  },
  {
    id: 'pcos',
    name: 'PCOS / PCOD',
    icon: 'female',
    section: 'hormonal',
    category: 'Ovarian & Endocrine',
    definition: 'Polycystic Ovary Syndrome is a complex endocrine disorder common among individuals of reproductive age, characterized by hormonal imbalances, ovulatory irregularities, and metabolic impacts.',
    commonSymptoms: [
      'Irregular, delayed, or completely absent menstrual periods',
      'Elevated androgen symptoms (hirsutism on chin/abdomen, cystic acne)',
      'Male-pattern hair thinning around the crown and temples',
      'Stubborn abdominal weight gain and intense sugar cravings',
      'Multiple immature follicles ("pearl necklace" pattern) seen on ultrasound'
    ],
    causes: 'A multifactorial condition linked to cellular insulin resistance, compensatory hyperinsulinemia, low-grade systemic inflammation, and strong polygenic hereditary factors.',
    evaluation: 'Rotterdam diagnostic criteria evaluation, transvaginal pelvic ultrasound, fasting insulin with oral glucose tolerance test, and serum hormone panels (LH:FSH ratio, total & free testosterone, DHEA-S).',
    treatment: 'Metabolic stabilization (Inositol, Metformin), cyclic or combined oral contraceptives for endometrial protection, anti-androgen therapies, low-glycemic Mediterranean nutrition, and resistance training.',
    warningText: 'Consult an endocrinologist or gynecologist if you have fewer than 8 menstrual cycles per year to safeguard long-term endometrial and cardiometabolic health.'
  },
  {
    id: 'insulin-resistance',
    name: 'Insulin Resistance',
    icon: 'bolt',
    section: 'hormonal',
    category: 'Metabolic',
    definition: 'A physiological state where muscle, fat, and liver cells do not respond effectively to insulin, causing the pancreas to churn out elevated insulin levels to manage bloodstream glucose.',
    commonSymptoms: [
      'Pronounced energy crashes after meals containing carbohydrates',
      'Unshakeable cravings for sweets, bread, or stimulants in the afternoon',
      'Central adiposity (visceral fat storage around the waistline)',
      'Dark velvety skin patches (Acanthosis nigricans) around neck or armpits',
      'Brain fog, lightheadedness, or irritability when meals are delayed'
    ],
    causes: 'Chronic dietary surplus, high ultra-processed carbohydrate intake, sedentary lifestyle, chronic sleep deprivation, elevated cortisol, and genetic predisposition.',
    evaluation: 'HOMA-IR calculation (Fasting Glucose x Fasting Insulin / 405), HbA1c, comprehensive lipid fraction panel (triglyceride-to-HDL ratio), and continuous glucose monitoring (CGM).',
    treatment: 'Whole-food fiber-rich nutrition, meal sequencing (fiber first, protein, then starch), daily post-meal brisk walking, targeted strength training, and supplements (Berberine, Alpha Lipoic Acid).',
    warningText: 'Catching insulin resistance early prevents progression to prediabetes and Type 2 diabetes while protecting ovulatory regularity.'
  },
  {
    id: 'hormonal-acne',
    name: 'Hormonal Acne',
    icon: 'masks',
    section: 'hormonal',
    category: 'Dermatological & Hormonal',
    definition: 'Inflammatory skin condition directly driven by cyclical fluctuations in estrogen, progesterone, and androgens stimulating the sebaceous glands to overproduce sebum.',
    commonSymptoms: [
      'Deep, tender, cystic lesions primarily along the jawline, chin, and neck',
      'Predictable monthly breakouts 7–10 days prior to menstruation',
      'Slow-healing lesions prone to post-inflammatory hyperpigmentation',
      'Excess skin oiliness accompanied by paradoxically dehydrated surface barrier'
    ],
    causes: 'Relative androgen dominance, heightened receptor sensitivity in skin follicles, sluggish hepatic estrogen metabolism, and gut microbiome dysbiosis.',
    evaluation: 'Skin analysis combined with day 19–22 luteal phase hormone panels (Progesterone, Estradiol, DHEA-S, Free Testosterone), alongside dietary trigger review.',
    treatment: 'Topical retinoids and azelaic acid, oral spironolactone or low-dose oral contraceptives under medical guidance, zinc picolinate, DIM, and gut barrier support.',
    warningText: 'Avoid aggressive manual extraction of cystic lesions; consult a dermatologist to prevent permanent scarring.'
  },
  {
    id: 'endometriosis',
    name: 'Endometriosis',
    icon: 'female',
    section: 'reproductive',
    category: 'Female Reproductive',
    definition: 'A chronic condition where tissue similar to the lining of the uterus grows outside the uterus on the ovaries, fallopian tubes, and pelvic peritoneum, causing intense inflammation and lesions.',
    commonSymptoms: [
      'Severe, debilitating menstrual cramps (dysmenorrhea) unresponsive to NSAIDs',
      'Chronic pelvic pain throughout the entire month',
      'Pain during or after sexual intercourse (dyspareunia)',
      'Painful bowel movements or urination during menstruation',
      'Subfertility or unexplained difficulty conceiving'
    ],
    causes: 'Multifactorial: retrograde menstruation, immune system dysregulation, coelomic metaplasia, cellular transport, and epigenetic inheritance.',
    evaluation: 'High-resolution transvaginal pelvic ultrasound by an expert sonographer, pelvic MRI with bowel prep, and definitive diagnosis via diagnostic laparoscopy.',
    treatment: 'Laparoscopic excision surgery by a dedicated specialist, hormonal suppression (progestins, GnRH agonists/antagonists), pelvic floor physical therapy, and anti-inflammatory protocol.',
    warningText: 'Severe, blinding pain or pain that prevents daily functioning is NOT normal. Seek a dedicated minimally invasive gynecologic surgeon (MIGS).'
  },
  {
    id: 'fibroids',
    name: 'Uterine Fibroids',
    icon: 'fiber_manual_record',
    section: 'reproductive',
    category: 'Female Reproductive',
    definition: 'Noncancerous benign muscular tumors of the uterus that vary from microscopic seedlings to bulky masses that distort the uterine cavity.',
    commonSymptoms: [
      'Very heavy or prolonged menstrual bleeding with large clots',
      'Pelvic pressure, fullness, or noticeable lower abdominal swelling',
      'Frequent urination due to bladder compression',
      'Low back pain or leg aching'
    ],
    causes: 'Genetic changes within uterine smooth muscle cells, stimulated by circulating estrogen and progesterone, and extracellular matrix remodeling.',
    evaluation: 'Pelvic examination, transabdominal and transvaginal ultrasound, saline infusion sonohysterography (SIS), or pelvic MRI.',
    treatment: 'Medical therapies (tranexamic acid, GnRH antagonists), uterine artery embolization (UAE), hysteroscopic or laparoscopic myomectomy, or radiofrequency ablation.',
    warningText: 'Seek urgent care if you develop sudden severe acute pelvic pain or signs of severe anemia (dizziness, pale skin, extreme shortness of breath).'
  },
  {
    id: 'cysts',
    name: 'Ovarian Cysts',
    icon: 'toll',
    section: 'reproductive',
    category: 'Female Reproductive',
    definition: 'Fluid-filled sacs or pockets within or on the surface of an ovary, commonly forming during normal ovulatory cycles (functional cysts) or due to underlying pathology.',
    commonSymptoms: [
      'Dull ache or sudden sharp pain on one side of the lower abdomen',
      'Pelvic fullness or bloating',
      'Pain during intercourse or heavy lifting'
    ],
    causes: 'Follicular growth failure to rupture, corpus luteum fluid retention, endometriosis (endometriomas / "chocolate cysts"), or dermoid development.',
    evaluation: 'Serial transvaginal ultrasound to monitor size and echogenicity, Doppler blood flow evaluation, and serum CA-125 when clinically indicated.',
    treatment: 'Watchful waiting with follow-up ultrasound in 6–8 weeks (most functional cysts resolve spontaneously), hormonal contraception to prevent future cysts, or laparoscopic cystectomy.',
    warningText: 'Sudden, excruciating one-sided pelvic pain accompanied by nausea and fever requires immediate emergency care for possible ovarian torsion.'
  },
  {
    id: 'pelvic-pain',
    name: 'Chronic Pelvic Pain',
    icon: 'sick',
    section: 'reproductive',
    category: 'Female Reproductive',
    definition: 'Non-menstrual pain located in the lower abdomen or pelvis that persists for six months or longer, significantly impacting physical and emotional quality of life.',
    commonSymptoms: [
      'Constant or intermittent dull aching in the pelvic bowl',
      'Sharp spasms triggered by sitting, walking, or intimacy',
      'Hypertonic (tight) pelvic floor muscles and hip stiffness'
    ],
    causes: 'Complex overlap of endometriosis, adenomyosis, interstitial cystitis, pelvic floor dysfunction, nerve entrapment (pudendal neuralgia), and central sensitization.',
    evaluation: 'Multidisciplinary assessment involving gynecology, pelvic floor physical therapy, urology, and pain management specialists.',
    treatment: 'Specialized pelvic floor manual therapy, trigger point injections, neuro-modulating medications, gentle somatic stretching, and breathwork.',
    warningText: 'Never accept dismissal of chronic pain as "just stress" — persistent pain warrants a comprehensive multidisciplinary investigation.'
  },
  {
    id: 'irregular-periods',
    name: 'Irregular & Absent Periods',
    icon: 'date_range',
    section: 'reproductive',
    category: 'Female Reproductive',
    definition: 'Menstrual cycle variance where cycle length deviates beyond 24–38 days, or bleeding is unpredictable in volume, duration, and frequency.',
    commonSymptoms: [
      'Cycles varying by more than 7–9 days each month',
      'Spotting between periods or post-coital spotting',
      'Periods arriving twice a month or once every few months'
    ],
    causes: 'Anovulation, PCOS, thyroid dysfunction, hyperprolactinemia, high stress/cortisol, low body fat/energy availability, or perimenopause.',
    evaluation: 'Cycle mapping chart, pregnancy test, day 3 FSH/LH/Estradiol, prolactin test, pelvic ultrasound, and endometrial thickness evaluation.',
    treatment: 'Underlying cause correction, cyclic progesterone administration, stress restoration, and nutritional replenishment.',
    warningText: 'Absence of a period for over 90 days (secondary amenorrhea) needs clinical workup to safeguard bone density and uterine health.'
  },
  {
    id: 'male-infertility',
    name: 'Male Factor Fertility',
    icon: 'male',
    section: 'reproductive',
    category: 'Male Reproductive',
    definition: 'Conditions impacting male reproductive capacity, contributing to approximately 40–50% of all couple fertility challenges.',
    commonSymptoms: [
      'Inability to achieve pregnancy after 12 months of timed intercourse',
      'Issues with sexual function (erectile difficulty or delayed ejaculation)',
      'Pain, swelling, or a palpable lump in the testicular or scrotal area',
      'Decreased facial or body hair indicative of hormonal deficiency'
    ],
    causes: 'Varicocele (enlarged scrotal veins), sperm count or motility deficiencies, hormonal imbalances (low testosterone, elevated prolactin), genetic factors, and environmental heat/toxin exposures.',
    evaluation: 'Comprehensive semen analysis (volume, count, motility, morphology according to WHO 6th edition criteria), scrotal Doppler ultrasound, and serum testosterone/FSH/LH levels.',
    treatment: 'Varicocele micro-surgical repair, antioxidant therapy (CoQ10, L-Carnitine), lifestyle optimization, hormone therapy, and assisted reproduction (IUI / IVF-ICSI).',
    warningText: 'A semen analysis is painless, non-invasive, and should always be conducted concurrently with female fertility evaluations.'
  },
  {
    id: 'erectile-dysfunction',
    name: 'Erectile & Androgen Health',
    icon: 'favorite',
    section: 'reproductive',
    category: 'Male Reproductive',
    definition: 'Persistent difficulty in achieving or sustaining an erection suitable for satisfactory sexual performance, often serving as an early barometer of vascular and endocrine wellness.',
    commonSymptoms: [
      'Trouble getting an erection or maintaining firmness',
      'Diminished morning erections and spontaneous sexual desire',
      'Accompanying afternoon fatigue, reduced muscle mass, and low mood'
    ],
    causes: 'Vascular endothelial dysfunction, low bioavailable testosterone, diabetes/insulin resistance, cardiovascular stress, performance anxiety, or medication side effects.',
    evaluation: 'Total and Free Testosterone, SHBG, lipid panel, fasting glucose, cardiovascular risk stratification, and nocturnal penile tumescence assessment.',
    treatment: 'Cardiovascular exercise, smoking cessation, PDE-5 inhibitors (Sildenafil, Tadalafil), testosterone optimization therapy when clinically indicated, and stress counseling.',
    warningText: 'Erectile changes frequently precede cardiovascular symptoms by 3 to 5 years; treat this as an important whole-body health indicator.'
  }
];

export const initialFaqs = [
  {
    id: 'faq-1',
    category: 'Hormones',
    question: 'What causes hormonal imbalance?',
    answer: 'Hormonal imbalances can be caused by various interconnected factors including chronic psychological stress (elevated cortisol), nutrient-poor diet, circadian disruption and lack of sleep, thyroid gland hypo/hyperfunction, polycystic ovary syndrome (PCOS), insulin resistance, and natural life transitions like puberty, postpartum, and perimenopause. Environmental endocrine disruptors (BPA, phthalates) can also mimic or block natural hormone signaling.'
  },
  {
    id: 'faq-2',
    category: 'Women\'s Health',
    question: 'What is PCOS and how is it managed?',
    answer: 'Polycystic Ovary Syndrome (PCOS) is a common hormonal condition affecting individuals with ovaries during reproductive years. Clinically diagnosed using the Rotterdam criteria, it typically presents with irregular or skipped periods, excess androgens (causing facial hair or acne), and polycystic ovaries on ultrasound. Management focuses on restoring ovulatory rhythm through insulin sensitization (lifestyle, inositol, metformin), cyclic progesterone support, and stress management.'
  },
  {
    id: 'faq-3',
    category: 'Treatments',
    question: 'When should I get my hormone levels tested?',
    answer: 'Consider testing if you experience persistent symptoms for 2–3 months, such as unexplained weight fluctuations, severe fatigue, menstrual cycles outside 24–38 days, unpredictable mood swings, adult cystic acne, hot flashes, or difficulty conceiving after 6–12 months. Hormones should be carefully timed to specific cycle days (e.g. Day 3 for baseline estrogen/FSH, Day 21 for progesterone) for clinical accuracy.'
  },
  {
    id: 'faq-4',
    category: 'Women\'s Health',
    question: 'How do I know if my period pain is abnormal?',
    answer: 'Mild pelvic cramping on day 1 or 2 that responds well to a standard dose of ibuprofen and does not interrupt school, work, or social life is considered physiological. However, pain that confines you to bed, causes nausea or vomiting, radiates down your thighs, requires escalating pain medications, or occurs during intercourse is abnormal and warrants evaluation for endometriosis, adenomyosis, or fibroids.'
  },
  {
    id: 'faq-5',
    category: 'Men\'s Health',
    question: 'What signs indicate low testosterone in men?',
    answer: 'Common symptoms of low testosterone (hypogonadism) include decreased sexual desire, reduced frequency of morning erections, erectile quality changes, unexplained persistent fatigue, loss of muscle mass, increased central body fat, mood changes (irritability or depression), and cognitive fog. A simple morning fasting blood draw testing Total and Free Testosterone confirms the diagnosis.'
  },
  {
    id: 'faq-6',
    category: 'Fertility',
    question: 'How long should we try before consulting a fertility specialist?',
    answer: 'The general clinical guideline recommends seeking a reproductive endocrinology consult after 12 months of regular, unprotected intercourse if the female partner is under 35. If the female partner is 35 or older, consult after 6 months. Seek evaluation immediately if there is a known history of irregular cycles, known endometriosis, prior pelvic surgery, or known male reproductive history.'
  },
  {
    id: 'faq-7',
    category: 'Treatments',
    question: 'What is cycle syncing and does it really work?',
    answer: 'Cycle syncing is the practice of aligning dietary intake, exercise intensity, and productivity schedules to the four distinct phases of the menstrual cycle (Menstrual, Follicular, Ovulatory, Luteal). While clinical trials are ongoing, matching physical load to fluctuating metabolic rates and estrogen/progesterone levels helps many individuals reduce PMS symptoms, prevent burnout, and stabilize blood sugar.'
  }
];

export const initialToolkits = [
  {
    id: 'toolkit-1',
    title: 'Understanding Thyroid Health: A Comprehensive Clinical Overview',
    type: 'Guide',
    category: 'Hormones',
    description: 'A comprehensive overview of thyroid hormone metabolism, TSH vs. Free T3/T4 differences, and autoimmune triggers.',
    pages: 14,
    downloadCount: 1240
  },
  {
    id: 'toolkit-2',
    title: 'Nutrition & Hormones: The Blood Sugar Balance Connection',
    type: 'Article',
    category: 'Nutrition',
    description: 'Explore the metabolic connections between blood sugar spikes, morning cortisol, estrogen clearance, and cycle cramps.',
    pages: 8,
    downloadCount: 890
  },
  {
    id: 'toolkit-3',
    title: 'Stress & Hormonal Regulation: Vagus Nerve & Sleep Pacing',
    type: 'Protocol',
    category: 'Lifestyle',
    description: 'Evidence-based somatic practices, vagal nerve stimulation, and circadian rhythm entrainment to calm the hypothalamic-pituitary-adrenal axis.',
    pages: 12,
    downloadCount: 1540
  }
];

export const initialDiagnostics = [
  {
    id: 'med-history',
    title: 'Medical History & Cycle Mapping',
    icon: 'history_edu',
    category: 'Foundational Intake',
    description: 'A detailed clinical dialogue covering your personal health chronology, family history, menstrual cycle patterns, previous pregnancies, and current medications.',
    whatItMeasures: 'Symptom timelines, cyclical patterns, potential hereditary risks, and lifestyle factors.',
    preparation: 'Track your last 3–6 months of cycle start dates, symptoms, and bring a list of all supplements.',
    commonIndications: ['All initial reproductive & endocrine consults', 'Irregular cycles', 'Unexplained fatigue']
  },
  {
    id: 'blood-tests',
    title: 'Comprehensive Blood & Metabolic Panels',
    icon: 'bloodtype',
    category: 'Laboratory Work',
    description: 'General metabolic health markers, complete blood counts, and micronutrient status to detect underlying inflammation or anemia.',
    whatItMeasures: 'CBC (hemoglobin/platelets), ferritin, vitamin D, vitamin B12, liver & kidney panels, and hs-CRP.',
    preparation: 'Often requires 8–12 hours of overnight water-only fasting before blood draw.',
    commonIndications: ['Heavy menstrual bleeding', 'Extreme fatigue', 'Nutritional deficiency checks']
  },
  {
    id: 'hormone-thyroid',
    title: 'Endocrine & Thyroid Profiles',
    icon: 'science',
    category: 'Endocrine Profiling',
    description: 'Timed blood assays measuring active signaling hormones that orchestrate your ovulation, metabolism, stress adaptation, and reproductive organs.',
    whatItMeasures: 'TSH, Free T3, Free T4, TPOAb, LH, FSH, Estradiol (Day 3), Progesterone (Day 21), DHEA-S, and AMH.',
    preparation: 'Must be drawn on specific cycle days (e.g., Day 2–4 for baseline, Day 20–22 for progesterone confirmation).',
    commonIndications: ['PCOS workup', 'Thyroid symptom presentation', 'Fertility ovarian reserve checks']
  },
  {
    id: 'ultrasound',
    title: 'Pelvic & Transvaginal Ultrasound',
    icon: 'waves',
    category: 'High-Resolution Imaging',
    description: 'A non-invasive, radiation-free imaging procedure using high-frequency acoustic waves to create real-time visualizations of pelvic organs.',
    whatItMeasures: 'Uterine morphology, endometrial stripe thickness, ovarian dimensions, antral follicle count, and presence of cysts/fibroids.',
    preparation: 'Full bladder for transabdominal scan, or empty bladder for transvaginal transducer probe.',
    commonIndications: ['Pelvic pain evaluation', 'Abnormal uterine bleeding', 'Ovarian cyst monitoring']
  },
  {
    id: 'physical-exam',
    title: 'Physical & Pelvic Examination',
    icon: 'stethoscope',
    category: 'Clinical Assessment',
    description: 'A gentle clinical examination by a qualified practitioner assessing vital signs, thyroid gland palpation, abdominal tenderness, and pelvic structural integrity.',
    whatItMeasures: 'Thyroid enlargement, cervical health (Pap smear / HPV), uterine mobility, and pelvic floor tenderness.',
    preparation: 'Schedule outside of your heaviest bleeding days when possible for optimal comfort.',
    commonIndications: ['Routine annual wellness', 'Cervical screening', 'Pelvic pain mapping']
  },
  {
    id: 'semen-analysis',
    title: 'Comprehensive Semen Analysis',
    icon: 'drive_file_rename',
    category: 'Male Reproductive Assay',
    description: 'A specialized laboratory microscopy assessment evaluating male reproductive fluid parameters in accordance with strict WHO clinical guidelines.',
    whatItMeasures: 'Total volume, sperm concentration, progressive motility percentage, vitality, and strict Krüger morphology.',
    preparation: 'Strictly 2 to 5 days of sexual abstinence prior to sample collection.',
    commonIndications: ['Couple fertility evaluation', 'Post-varicocelectomy check', 'Preconception planning']
  }
];
