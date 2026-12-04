import dotenv from 'dotenv';
import mongoose from 'mongoose';
import Project from './models/Project.js';
import Skill from './models/Skill.js';
import Extracurricular from './models/Extracurricular.js';
import {
  seedProjects,
  seedSkills,
  seedExtracurriculars,
} from './data/seedData.js';

dotenv.config();

const seedDatabase = async () => {
  const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/samyak_portfolio';
  try {
    await mongoose.connect(uri);
    console.log('Connected to MongoDB for seeding...');

    await Promise.all([
      Project.deleteMany({}),
      Skill.deleteMany({}),
      Extracurricular.deleteMany({}),
    ]);

    await Project.insertMany(seedProjects);
    await Skill.insertMany(seedSkills);
    await Extracurricular.insertMany(seedExtracurriculars);

    console.log(
      `Seeded ${seedProjects.length} projects, ${seedSkills.length} skill categories, and ${seedExtracurriculars.length} extracurricular/certification/hobby items.`
    );
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error.message);
    process.exit(1);
  }
};

seedDatabase();
