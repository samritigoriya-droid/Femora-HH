import { db } from '../data/db.js';

export const symptomsController = {
  getAll: (req, res, next) => {
    try {
      const { category } = req.query;
      let symptoms = db.get().symptoms || [];

      if (category && category !== 'All') {
        symptoms = symptoms.filter((s) => s.category.toLowerCase() === category.toLowerCase());
      }

      res.json({
        success: true,
        count: symptoms.length,
        data: symptoms
      });
    } catch (err) {
      next(err);
    }
  },

  match: (req, res, next) => {
    try {
      const { symptoms } = req.body;

      if (!Array.isArray(symptoms)) {
        return res.status(400).json({
          success: false,
          error: 'The request body must contain an array of selected symptom identifiers or names.'
        });
      }

      const allSymptoms = db.get().symptoms || [];
      const topics = db.get().topics || [];

      // Resolve provided identifiers or strings to symptom objects
      const selectedSymptomObjs = allSymptoms.filter(
        (s) => symptoms.includes(s.id) || symptoms.includes(s.name)
      );

      // Score conditions
      const matches = topics
        .map((topic) => {
          const matchedSymptoms = selectedSymptomObjs.filter(
            (s) => s.relatedConditions && s.relatedConditions.includes(topic.name)
          );

          const matchedCount = matchedSymptoms.length;
          const matchPercentage =
            selectedSymptomObjs.length > 0
              ? Math.min(100, Math.round((matchedCount / Math.max(1, selectedSymptomObjs.length)) * 100))
              : 0;

          return {
            topic,
            matchedCount,
            matchPercentage,
            matchedSymptoms: matchedSymptoms.map((s) => s.name)
          };
        })
        .filter((item) => item.matchedCount > 0)
        .sort((a, b) => b.matchedCount - a.matchedCount);

      // Generate customized doctor discussion questions
      const discussionQuestions = [
        `Could my reported symptoms (${selectedSymptomObjs.map((s) => s.name).join(', ')}) be indicative of an endocrine or reproductive condition?`,
        'Would comprehensive baseline hormone profiling (TSH, Free T3/T4, Day 3 Estradiol/FSH, Fasting Insulin) be clinically helpful?',
        'Are there pelvic imaging or specialized ultrasound protocols recommended for structural evaluation?',
        'What targeted nutrition, micronutrient, or lifestyle protocols could support my medical treatment plan?'
      ];

      res.json({
        success: true,
        selectedCount: selectedSymptomObjs.length,
        selectedSymptoms: selectedSymptomObjs,
        matchedConditionsCount: matches.length,
        matches,
        discussionQuestions
      });
    } catch (err) {
      next(err);
    }
  }
};
