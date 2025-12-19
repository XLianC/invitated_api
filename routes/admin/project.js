const express = require('express');
const auth = require('../../middleware/auth');
const supabaseAdmin = require('../../lib/supabaseAdmin');

const router = express.Router();

/**
 * GET my project
 */
router.get('/', auth, async (req, res) => {
  const { data, error } = await supabaseAdmin
    .from('projects')
    .select('*')
    .eq('user_id', req.user.id)
    .single();

  if (error) return res.status(404).json({ error: 'Project not found' });

  res.json(data);
});

/**
 * UPDATE project
 */
router.put('/:id', auth, async (req, res) => {
  const { id } = req.params;

  const { data, error } = await supabaseAdmin
    .from('projects')
    .update(req.body)
    .eq('id', id)
    .eq('user_id', req.user.id)
    .select()
    .single();

  if (error) return res.status(403).json({ error: error.message });

  res.json(data);
});

module.exports = router;