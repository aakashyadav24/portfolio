require('dotenv').config();
const mongoose = require('mongoose');
const { Project, Experience, Skill, Achievement, Section } = require('./models');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/portfolio';

const seedData = async () => {
  await mongoose.connect(MONGODB_URI);
  console.log('Connected to MongoDB');

  // Clear existing data
  await Promise.all([
    Project.deleteMany({}),
    Experience.deleteMany({}),
    Skill.deleteMany({}),
    Achievement.deleteMany({}),
    Section.deleteMany({})
  ]);
  console.log('Cleared existing data');

  // Seed Sections
  await Section.insertMany([
    { name: 'hero', label: 'Hero / About', visible: true, order: 1 },
    { name: 'skills', label: 'Technical Skills', visible: true, order: 2 },
    { name: 'experience', label: 'Experience', visible: true, order: 3 },
    { name: 'projects', label: 'Projects', visible: true, order: 4 },
    { name: 'research', label: 'Research & Publications', visible: true, order: 5 },
    { name: 'achievements', label: 'Certifications & Achievements', visible: true, order: 6 },
    { name: 'contact', label: 'Contact', visible: true, order: 7 }
  ]);

  // Seed Projects
  await Project.insertMany([
    {
      title: 'EduLex — AI-Powered Dyslexia-Aware Learning Assistant',
      description: 'A multimodal AI platform generating simplified text, visuals, and educational videos in real time for dyslexic learners.',
      techStack: ['Python', 'Streamlit', 'BERT', 'Stable Diffusion XL', 'Stable Video Diffusion', 'WordNet', 'Edge-TTS'],
      period: 'Jan 2026 – Feb 2026',
      highlights: [
        'Built a multimodal AI platform generating simplified text, visuals, and educational videos in real time',
        'Fine-tuned BERT token classifier achieving 92% precision',
        'Implemented automated text simplification using synonym replacement and syllable segmentation',
        'Designed accessibility-first UI improving comprehension and engagement'
      ],
      githubUrl: 'https://github.com/aakashyadav24',
      order: 1
    },
    {
      title: 'PWD Sampark AI — Voice Based Grievance Redressal System',
      description: 'A voice-driven AI grievance filing system enabling citizens to register complaints via speech with NLP-based intent extraction.',
      techStack: ['Python', 'Tkinter', 'Google Speech API', 'Gemini LLM', 'SQLite', 'Firebase', 'NLP'],
      period: 'Sept 2025 – Oct 2025',
      highlights: [
        'Developed a voice-driven AI grievance filing system for citizens',
        'Implemented real-time speech-to-text processing and NLP-based intent extraction',
        'Reduced complaint registration time by approximately 40%'
      ],
      githubUrl: 'https://github.com/aakashyadav24',
      order: 2
    }
  ]);

  // Seed Experience
  await Experience.insertMany([
    {
      company: '3Skill',
      role: 'ML Intern — Wine Quality Prediction System',
      period: 'Dec 2025 – Jan 2026',
      description: 'Built an end-to-end ML pipeline including preprocessing, feature engineering, training, and optimization.',
      techStack: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Matplotlib', 'Seaborn', 'GridSearchCV'],
      highlights: [
        'Built end-to-end ML pipeline including preprocessing, feature engineering, training, and optimization',
        'Improved model accuracy from 85% to 90% using hyperparameter tuning',
        'Converted regression task into binary classification for better decision-making'
      ],
      type: 'internship',
      order: 1
    }
  ]);

  // Seed Skills
  await Skill.insertMany([
    { category: 'Programming', items: ['Python', 'Java', 'SQL', 'JavaScript', 'HTML', 'CSS'], order: 1 },
    { category: 'AI / ML', items: ['Machine Learning', 'NLP', 'Computer Vision', 'Model Training & Evaluation'], order: 2 },
    { category: 'Libraries & Tools', items: ['NumPy', 'Pandas', 'Scikit-learn', 'TensorFlow', 'OpenCV', 'BERT'], order: 3 },
    { category: 'Infrastructure', items: ['Git', 'MySQL', 'Firebase', 'MongoDB', 'Streamlit'], order: 4 }
  ]);

  // Seed Achievements
  await Achievement.insertMany([
    {
      title: 'EduLex Research Paper Submitted',
      description: 'EduLex: AI-Powered Dyslexia-Aware Learning Assistant — Submitted to npj Science of Learning (Nature Portfolio), under technical review',
      type: 'publication',
      year: '2026',
      order: 1
    },
    {
      title: 'Udbhav 2025 Innovation Challenge — 3rd Place',
      description: 'Team Leader of Team Cognitia — Secured 3rd position (Top 5 finalist) in Udbhav 2025 Innovation Challenge Level-I',
      type: 'award',
      year: '2025',
      order: 2
    },
    {
      title: 'Oracle Cloud Infrastructure 2025 — AI Foundations Associate',
      description: 'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate',
      type: 'certification',
      year: '2025',
      order: 3
    },
    {
      title: 'IBM — Python for Data Science',
      description: 'Certified in Python for Data Science by IBM',
      type: 'certification',
      year: '2024',
      order: 4
    },
    {
      title: 'NCC \'C\' Certificate',
      description: 'National Cadet Corps (India) — highest level NCC certification',
      type: 'award',
      year: '2024',
      order: 5
    }
  ]);

  console.log('✅ Database seeded successfully!');
  await mongoose.disconnect();
};

seedData().catch(err => {
  console.error('Seed error:', err);
  process.exit(1);
});
