import { db } from '../data/db.js';

export const diagnosticsController = {
  getAll: (req, res, next) => {
    try {
      const { category, search } = req.query;
      let diagnostics = db.get().diagnostics || [];

      if (category && category !== 'All') {
        diagnostics = diagnostics.filter((d) => d.category === category);
      }

      if (search) {
        const q = search.toLowerCase();
        diagnostics = diagnostics.filter(
          (d) =>
            d.title.toLowerCase().includes(q) ||
            d.description.toLowerCase().includes(q) ||
            d.whatItMeasures.toLowerCase().includes(q)
        );
      }

      res.json({
        success: true,
        count: diagnostics.length,
        data: diagnostics
      });
    } catch (err) {
      next(err);
    }
  },

  getRedFlags: (req, res, next) => {
    try {
      const redFlags = [
        'Persistent, severe pelvic pain that interferes with daily tasks or sleep',
        'Soaking through two or more pads/tampons per hour for two hours in a row',
        'Unexplained absence of a period for over 90 days (amenorrhea)',
        'Sudden severe acute one-sided pelvic pain with nausea (possible ovarian torsion)',
        'Cycles consistently lasting shorter than 21 days or longer than 35 days',
        'Post-menopausal bleeding or bleeding after sexual intercourse'
      ];

      res.json({
        success: true,
        count: redFlags.length,
        data: redFlags
      });
    } catch (err) {
      next(err);
    }
  }
};
