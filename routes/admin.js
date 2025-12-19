const express = require('express');
const supabaseAdmin = require('../lib/supabaseAdmin');
const auth = require('../middleware/auth');
const adminOnly = require('../middleware/adminOnly');
// Import sub-routes
const authRoutes = require('./admin/auth');
const projectRoutes = require('./admin/project');
const weddingRoutes = require('./admin/wedding');
const galleryRoutes = require('./admin/gallery');


const router = express.Router();
// Mount sub-routes
router.use('/auth', authRoutes);
router.use('/projects', projectRoutes);
router.use('/wedding', weddingRoutes);
router.use('/gallery', galleryRoutes);


/**
 * CREATE CLIENT ACCOUNT
 * Only admin can access
 */
router.post('/create-client', auth, adminOnly, async (req, res) => {
  const { email, password, full_name } = req.body;

  try {
    // 1. Create Supabase Auth user
    const { data, error } = await supabaseAdmin.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
    });

    if (error) throw error;

    // 2. Insert profile
    await supabaseAdmin.from('profiles').insert({
      id: data.user.id,
      full_name,
      role: 'client',
    });

    res.json({
      message: 'Client account created successfully',
      user_id: data.user.id,
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;