const express = require('express');

const authRoutes = require('./auth');
const projectRoutes = require('./project');
const weddingRoutes = require('./wedding');
const galleryRoutes = require('./gallery');

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/projects', projectRoutes);
router.use('/wedding', weddingRoutes);
router.use('/gallery', galleryRoutes);

module.exports = router;