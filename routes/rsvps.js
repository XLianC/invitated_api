const express = require('express');
const { body, validationResult } = require('express-validator');
const auth = require('../middleware/auth');

module.exports = (supabase) => {
  const router = express.Router();

  /**
   * GET all RSVPs
   * 🔒 Protected
   */
  // routes/rsvps.js
router.get('/', async (req, res) => {
    const { project_id } = req.query;

    if (!project_id) {
      return res.status(400).json({ error: 'project_id is required' });
    }

    const { data, error } = await supabase
      .from('rsvps')
      .select('*')
      .eq('project_id', project_id)
      .order('created_at', { ascending: false });

    if (error) return res.status(500).json({ error: error.message });
    res.json(data);
  });

  /**
   * GET single RSVP
   * 🔒 Protected
   */
  router.get('/:id', auth, async (req, res) => {
    const { data, error } = await supabase
      .from('rsvps')
      .select('*')
      .eq('id', req.params.id)
      .single();

    if (error) return res.status(404).json({ error: error.message });
    res.json(data);
  });

  /**
   * POST RSVP (Public)
   */
  router.post(
    '/',
    body('name').trim().notEmpty(),
    body('email').isEmail(),
    body('phone_number').trim().notEmpty(),
    body('number_of_guests').optional().isInt({ min: 0 }),
    body('attend').optional().isBoolean(),
    async (req, res) => {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const {
        project_id,
        name,
        email,
        phone_number,
        number_of_guests = 0,
        attend = true,
      } = req.body;

      const { data, error } = await supabase
        .from('rsvps')
        .insert([{ project_id,name, email, phone_number, number_of_guests, attend }])
        .select()
        .single();

      if (error) return res.status(500).json({ error: error.message });
      res.status(201).json(data);
    }
  );

  /**
   * PUT update RSVP
   * 🔒 Protected
   */
  router.put(
    '/:id',
    auth,
    body('name').optional().trim().notEmpty(),
    body('email').optional().isEmail(),
    body('phone_number').optional().trim().notEmpty(),
    body('number_of_guests').optional().isInt({ min: 0 }),
    body('attend').optional().isBoolean(),
    async (req, res) => {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      if (Object.keys(req.body).length === 0) {
        return res.status(400).json({ error: 'No data to update' });
      }

      const { data, error } = await supabase
        .from('rsvps')
        .update(req.body)
        .eq('id', req.params.id)
        .select()
        .single();

      if (error) return res.status(500).json({ error: error.message });
      if (!data) return res.status(404).json({ error: 'RSVP not found' });

      res.json({
        message: 'RSVP updated successfully',
        data,
      });
    }
  );

  /**
   * DELETE RSVP
   * 🔒 Protected
   */
  router.delete('/:id', auth, async (req, res) => {
    const { error } = await supabase
      .from('rsvps')
      .delete()
      .eq('id', req.params.id);

    if (error) return res.status(500).json({ error: error.message });

    res.json({ message: 'RSVP deleted successfully' });
  });

  return router;
};