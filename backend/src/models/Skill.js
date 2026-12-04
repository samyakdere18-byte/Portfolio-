import mongoose from 'mongoose';

const skillSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    skills: [{ type: String, required: true, trim: true }],
    accentColor: { type: String, default: '#2563EB' },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const Skill = mongoose.model('Skill', skillSchema);
export default Skill;
