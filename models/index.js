const mongoose = require('mongoose');

// Project model
const projectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  techStack: [String],
  period: String,
  highlights: [String],
  githubUrl: String,
  liveUrl: String,
  order: { type: Number, default: 0 }
}, { timestamps: true });

// Experience/Internship model
const experienceSchema = new mongoose.Schema({
  company: { type: String, required: true },
  role: { type: String, required: true },
  period: String,
  description: String,
  techStack: [String],
  highlights: [String],
  type: { type: String, enum: ['internship', 'job', 'freelance'], default: 'internship' },
  order: { type: Number, default: 0 }
}, { timestamps: true });

// Skill model
const skillSchema = new mongoose.Schema({
  category: { type: String, required: true },
  items: [String],
  order: { type: Number, default: 0 }
}, { timestamps: true });

// Achievement model
const achievementSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  type: { type: String, enum: ['award', 'certification', 'publication', 'other'], default: 'other' },
  year: String,
  order: { type: Number, default: 0 }
}, { timestamps: true });

// Section visibility model (to toggle sections on/off)
const sectionSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  label: String,
  visible: { type: Boolean, default: true },
  order: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = {
  Project: mongoose.model('Project', projectSchema),
  Experience: mongoose.model('Experience', experienceSchema),
  Skill: mongoose.model('Skill', skillSchema),
  Achievement: mongoose.model('Achievement', achievementSchema),
  Section: mongoose.model('Section', sectionSchema)
};
