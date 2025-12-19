const express = require('express');
const auth = require('../../middleware/auth');
const supabaseAdmin = require('../../lib/supabaseAdmin');

const router = express.Router();

/**
 * GET gallery by project
 */
router.get('/:project_id', auth, async (req, res) => {
  const { project_id } = req.params;

  const { data, error } = await supabaseAdmin
    .from('galleries')
    .select('*')
    .eq('project_id', project_id)
    .order('created_at', { ascending: false });

  if (error) return res.status(500).json({ error: error.message });

  res.json(data);
});

/**
 * ADD image
 */
router.post('/', auth, async (req, res) => {
  const { project_id, image_url } = req.body;

  const { data, error } = await supabaseAdmin
    .from('galleries')
    .insert({ project_id, image_url })
    .select()
    .single();

  if (error) return res.status(400).json({ error: error.message });

  res.status(201).json(data);
});

/**
 * DELETE image
 */
router.delete('/:id', auth, async (req, res) => {
  const { id } = req.params;

  const { error } = await supabaseAdmin
    .from('galleries')
    .delete()
    .eq('id', id);

  if (error) return res.status(400).json({ error: error.message });

  res.json({ message: 'Image deleted' });
});

module.exports = router;