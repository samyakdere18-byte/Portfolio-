import Extracurricular from '../models/Extracurricular.js';
import { getDbStatus } from '../config/db.js';
import { seedExtracurriculars } from '../data/seedData.js';

export const getExtracurriculars = async (req, res) => {
  try {
    const { type } = req.query;

    if (getDbStatus()) {
      const count = await Extracurricular.countDocuments();
      if (count === 0) {
        await Extracurricular.insertMany(seedExtracurriculars);
      }
      const filter = type ? { type } : {};
      const items = await Extracurricular.find(filter).sort({ order: 1 });
      return res.json({ success: true, count: items.length, data: items });
    }

    let items = [...seedExtracurriculars].sort((a, b) => a.order - b.order);
    if (type) {
      items = items.filter((item) => item.type === type);
    }

    return res.json({
      success: true,
      count: items.length,
      source: 'fallback',
      data: items,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch extracurriculars',
      error: error.message,
    });
  }
};
