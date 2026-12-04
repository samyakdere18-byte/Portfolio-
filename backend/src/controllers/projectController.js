import Project from '../models/Project.js';
import { getDbStatus } from '../config/db.js';
import { seedProjects } from '../data/seedData.js';

export const getProjects = async (req, res) => {
  try {
    const { category, featured } = req.query;

    if (getDbStatus()) {
      const count = await Project.countDocuments();
      if (count === 0) {
        await Project.insertMany(seedProjects);
      }

      const filter = {};
      if (category && category !== 'All') {
        filter.category = category;
      }
      if (featured === 'true') {
        filter.featured = true;
      }

      const projects = await Project.find(filter).sort({ order: 1 });
      return res.json({ success: true, count: projects.length, data: projects });
    }

    // Fallback when MongoDB daemon is not running
    let results = [...seedProjects].sort((a, b) => a.order - b.order);
    if (category && category !== 'All') {
      results = results.filter((p) => p.category === category);
    }
    if (featured === 'true') {
      results = results.filter((p) => p.featured === true);
    }

    return res.json({
      success: true,
      count: results.length,
      source: 'fallback',
      data: results,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch projects',
      error: error.message,
    });
  }
};

export const getProjectById = async (req, res) => {
  try {
    const { id } = req.params;

    if (getDbStatus()) {
      const project = await Project.findById(id);
      if (!project) {
        return res.status(404).json({ success: false, message: 'Project not found' });
      }
      return res.json({ success: true, data: project });
    }

    const project = seedProjects.find((p) => p._id === id || p.projectCode === id);
    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    return res.json({ success: true, source: 'fallback', data: project });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch project details',
      error: error.message,
    });
  }
};
