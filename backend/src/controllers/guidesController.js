import { db } from '../data/db.js';

export const guidesController = {
  getHormonalGuides: (req, res, next) => {
    try {
      const { query, category } = req.query;
      let topics = (db.get().topics || []).filter((t) => t.section === 'hormonal');

      if (category && category !== 'All') {
        topics = topics.filter((t) => t.category === category);
      }

      if (query) {
        const q = query.toLowerCase();
        topics = topics.filter(
          (t) =>
            t.name.toLowerCase().includes(q) ||
            t.definition.toLowerCase().includes(q) ||
            t.causes.toLowerCase().includes(q) ||
            t.commonSymptoms.some((s) => s.toLowerCase().includes(q))
        );
      }

      res.json({
        success: true,
        count: topics.length,
        data: topics
      });
    } catch (err) {
      next(err);
    }
  },

  getReproductiveGuides: (req, res, next) => {
    try {
      const { query, category } = req.query;
      let topics = (db.get().topics || []).filter((t) => t.section === 'reproductive');

      if (category && category !== 'All') {
        topics = topics.filter((t) => t.category === category);
      }

      if (query) {
        const q = query.toLowerCase();
        topics = topics.filter(
          (t) =>
            t.name.toLowerCase().includes(q) ||
            t.definition.toLowerCase().includes(q) ||
            t.causes.toLowerCase().includes(q) ||
            t.commonSymptoms.some((s) => s.toLowerCase().includes(q))
        );
      }

      res.json({
        success: true,
        count: topics.length,
        data: topics
      });
    } catch (err) {
      next(err);
    }
  },

  getById: (req, res, next) => {
    try {
      const { id } = req.params;
      const topic = (db.get().topics || []).find((t) => t.id === id);

      if (!topic) {
        return res.status(404).json({
          success: false,
          error: `Condition guide not found for id ${id}`
        });
      }

      res.json({
        success: true,
        data: topic
      });
    } catch (err) {
      next(err);
    }
  }
};
