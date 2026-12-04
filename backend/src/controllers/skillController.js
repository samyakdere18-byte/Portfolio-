import Skill from '../models/Skill.js';
import { getDbStatus } from '../config/db.js';
import { seedSkills } from '../data/seedData.js';

export const getSkills = async (req, res) => {
  try {
    if (getDbStatus()) {
      const count = await Skill.countDocuments();
      if (count === 0) {
        await Skill.insertMany(seedSkills);
      }
      const skills = await Skill.find({}).sort({ order: 1 });
      return res.json({ success: true, count: skills.length, data: skills });
    }

    const sorted = [...seedSkills].sort((a, b) => a.order - b.order);
    return res.json({
      success: true,
      count: sorted.length,
      source: 'fallback',
      data: sorted,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch skills matrix',
      error: error.message,
    });
  }
};
