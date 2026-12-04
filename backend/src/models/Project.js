import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    projectCode: { type: String, trim: true },
    title: { type: String, required: true, trim: true },
    tagline: { type: String, required: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: ['UI/UX & Design', 'Web Applications'],
    },
    type: { type: String, required: true, trim: true },
    featured: { type: Boolean, default: false },
    tags: [{ type: String, trim: true }],
    overview: { type: String, required: true },
    impactNotice: { type: String, required: true },
    problemStatement: { type: String, required: true },
    targetUsers: [{ type: String, trim: true }],
    designChallenges: [{ type: String, trim: true }],
    userJourney: { type: String, required: true },
    techImplementation: [{ type: String, trim: true }],
    keyFeatures: [{ type: String, trim: true }],
    outcomes: { type: String, required: true },
    liveUrl: { type: String, default: '' },
    githubUrl: { type: String, default: '' },
    order: { type: Number, default: 0 },
    accentColor: { type: String, default: '#2563EB' },
  },
  { timestamps: true }
);

const Project = mongoose.model('Project', projectSchema);
export default Project;
