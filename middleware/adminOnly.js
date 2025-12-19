const supabaseAdmin = require('../lib/supabaseAdmin');

module.exports = async (req, res, next) => {
  try {
    const { data, error } = await supabaseAdmin
      .from('profiles')
      .select('role')
      .eq('id', req.user.id)
      .single();

    if (error || !data || data.role !== 'admin') {
      return res.status(403).json({ error: 'Admin access only' });
    }

    next();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};