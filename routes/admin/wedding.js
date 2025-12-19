const express = require('express');
const auth = require('../../middleware/auth');
const supabaseAdmin = require('../../lib/supabaseAdmin');

const router = express.Router();

/**
 * GET wedding details by project
 */
router.get('/:project_id', auth, async (req, res) => {
  const { project_id } = req.params;

  const { data, error } = await supabaseAdmin
    .from('wedding_details')
    .select('*')
    .eq('project_id', project_id)
    .single();

  if (error) return res.status(404).json({ error: 'Wedding details not found' });

  res.json(data);
});

/**
 * UPDATE wedding details
 */
router.put('/:project_id', auth, async (req, res) => {
  const { project_id } = req.params;

  const { data, error } = await supabaseAdmin
    .from('wedding_details')
    .update(req.body)
    .eq('project_id', project_id)
    .select()
    .single();

  if (error) return res.status(400).json({ error: error.message });

  res.json(data);
});

module.exports = router;