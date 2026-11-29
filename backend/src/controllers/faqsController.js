import { db } from '../data/db.js';

export const faqsController = {
  getAll: (req, res, next) => {
    try {
      const { category, query } = req.query;
      let faqs = db.get().faqs || [];

      if (category && category !== 'All') {
        faqs = faqs.filter((f) => f.category.toLowerCase() === category.toLowerCase());
      }

      if (query) {
        const q = query.toLowerCase();
        faqs = faqs.filter(
          (f) =>
            f.question.toLowerCase().includes(q) ||
            f.answer.toLowerCase().includes(q)
        );
      }

      res.json({
        success: true,
        count: faqs.length,
        data: faqs
      });
    } catch (err) {
      next(err);
    }
  }
};
