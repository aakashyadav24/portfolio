const express = require('express');
const router = express.Router();
const { Project, Experience, Skill, Achievement, Section } = require('../models');

// GET all portfolio data (used by the frontend)
router.get('/portfolio', async (req, res) => {
  try {
    const [projects, experiences, skills, achievements, sections] = await Promise.all([
      Project.find().sort('order'),
      Experience.find().sort('order'),
      Skill.find().sort('order'),
      Achievement.find().sort('order'),
      Section.find({ visible: true }).sort('order')
    ]);
    res.json({ projects, experiences, skills, achievements, sections });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ─── SECTIONS ───────────────────────────────────────────────
router.get('/sections', async (req, res) => {
  try {
    const sections = await Section.find().sort('order');
    res.json(sections);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.patch('/sections/:id', async (req, res) => {
  try {
    const section = await Section.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(section);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// ─── PROJECTS ───────────────────────────────────────────────
router.get('/projects', async (req, res) => {
  try { res.json(await Project.find().sort('order')); }
  catch (err) { res.status(500).json({ error: err.message }); }
});

router.post('/projects', async (req, res) => {
  try {
    const project = new Project(req.body);
    await project.save();
    res.status(201).json(project);
  } catch (err) { res.status(400).json({ error: err.message }); }
});

router.put('/projects/:id', async (req, res) => {
  try {
    const project = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(project);
  } catch (err) { res.status(400).json({ error: err.message }); }
});

router.delete('/projects/:id', async (req, res) => {
  try {
    await Project.findByIdAndDelete(req.params.id);
    res.json({ message: 'Project deleted' });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// ─── EXPERIENCE ─────────────────────────────────────────────
router.get('/experience', async (req, res) => {
  try { res.json(await Experience.find().sort('order')); }
  catch (err) { res.status(500).json({ error: err.message }); }
});

router.post('/experience', async (req, res) => {
  try {
    const exp = new Experience(req.body);
    await exp.save();
    res.status(201).json(exp);
  } catch (err) { res.status(400).json({ error: err.message }); }
});

router.put('/experience/:id', async (req, res) => {
  try {
    const exp = await Experience.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(exp);
  } catch (err) { res.status(400).json({ error: err.message }); }
});

router.delete('/experience/:id', async (req, res) => {
  try {
    await Experience.findByIdAndDelete(req.params.id);
    res.json({ message: 'Experience deleted' });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// ─── SKILLS ─────────────────────────────────────────────────
router.get('/skills', async (req, res) => {
  try { res.json(await Skill.find().sort('order')); }
  catch (err) { res.status(500).json({ error: err.message }); }
});

router.post('/skills', async (req, res) => {
  try {
    const skill = new Skill(req.body);
    await skill.save();
    res.status(201).json(skill);
  } catch (err) { res.status(400).json({ error: err.message }); }
});

router.delete('/skills/:id', async (req, res) => {
  try {
    await Skill.findByIdAndDelete(req.params.id);
    res.json({ message: 'Skill deleted' });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// ─── ACHIEVEMENTS ────────────────────────────────────────────
router.get('/achievements', async (req, res) => {
  try { res.json(await Achievement.find().sort('order')); }
  catch (err) { res.status(500).json({ error: err.message }); }
});

router.post('/achievements', async (req, res) => {
  try {
    const ach = new Achievement(req.body);
    await ach.save();
    res.status(201).json(ach);
  } catch (err) { res.status(400).json({ error: err.message }); }
});

router.delete('/achievements/:id', async (req, res) => {
  try {
    await Achievement.findByIdAndDelete(req.params.id);
    res.json({ message: 'Achievement deleted' });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;
