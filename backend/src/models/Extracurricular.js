import mongoose from 'mongoose';

const extracurricularSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    organization: { type: String, required: true, trim: true },
    role: { type: String, trim: true, default: '' },
    period: { type: String, trim: true, default: '' },
    type: {
      type: String,
      required: true,
      enum: ['extracurricular', 'certification', 'hobby'],
    },
    description: { type: String, required: true },
    credentialUrl: { type: String, default: '' },
    tags: [{ type: String, trim: true }],
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const Extracurricular = mongoose.model('Extracurricular', extracurricularSchema);
export default Extracurricular;
