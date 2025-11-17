// routes/rsvps.js
const express = require('express');
const { body, validationResult } = require('express-validator');

module.exports = (supabase) => {
  const router = express.Router();

  // GET all RSVPs
  router.get('/', async (req, res) => {
    const { data, error } = await supabase
      .from('rsvps')
      .select('*')
      .order('id', { ascending: false });

    if (error) return res.status(500).json({ error: error.message });
    res.json(data);
  });

  // GET single RSVP by ID
  router.get('/:id', async (req, res) => {
    const { data, error } = await supabase
      .from('rsvps')
      .select('*')
      .eq('id', req.params.id)
      .single();

    if (error) return res.status(404).json({ error: error.message });
    res.json(data);
  });

  // POST new RSVP
  router.post(
    '/',
    body('name').trim().notEmpty(),
    body('email').isEmail(),
    body('phone_number').trim().notEmpty(),
    body('number_of_guests').optional().isInt({ min: 0 }),
    body('attend').optional().isBoolean(),
    async (req, res) => {
      const errors = validationResult(req);
      if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

      const { name, email, phone_number, number_of_guests = 0, attend = true } = req.body;

      const { data, error } = await supabase
        .from('rsvps')
        .insert([{ name, email, phone_number, number_of_guests, attend }])
        .select()
        .single();

      if (error) return res.status(500).json({ error: error.message });
      res.status(201).json(data);
    }
  );

  // DELETE RSVP by ID
  router.delete('/:id', async (req, res) => {
    const { error } = await supabase.from('rsvps').delete().eq('id', req.params.id);
    if (error) return res.status(500).json({ error: error.message });
    res.json({ message: 'RSVP deleted successfully' });
  });

  return router;
};