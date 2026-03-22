const express = require('express');
const router = express.Router();
const pool = require('../db');

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validatePerson(body) {
  const { full_name, email } = body;
  if (!full_name || !full_name.trim()) {
    return { valid: false, status: 400, error: 'FULL_NAME_REQUIRED' };
  }
  if (!email || !email.trim()) {
    return { valid: false, status: 400, error: 'EMAIL_REQUIRED' };
  }
  if (!EMAIL_REGEX.test(email)) {
    return { valid: false, status: 400, error: 'INVALID_EMAIL_FORMAT' };
  }
  return { valid: true };
}

// GET /api/people - Get all people
router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM people ORDER BY id ASC');
    res.status(200).json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'SERVER_ERROR' });
  }
});

// GET /api/people/:id - Get single person
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT * FROM people WHERE id = $1', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'PERSON_NOT_FOUND' });
    }
    res.status(200).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'SERVER_ERROR' });
  }
});

// POST /api/people - Create new person
router.post('/', async (req, res) => {
  const validation = validatePerson(req.body);
  if (!validation.valid) {
    return res.status(validation.status).json({ error: validation.error });
  }

  const { full_name, email } = req.body;

  try {
    const result = await pool.query(
      'INSERT INTO people (full_name, email) VALUES ($1, $2) RETURNING *',
      [full_name.trim(), email.trim().toLowerCase()]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    if (err.code === '23505') {
      return res.status(409).json({ error: 'EMAIL_ALREADY_EXISTS' });
    }
    console.error(err);
    res.status(500).json({ error: 'SERVER_ERROR' });
  }
});

// PUT /api/people/:id - Update person
router.put('/:id', async (req, res) => {
  const validation = validatePerson(req.body);
  if (!validation.valid) {
    return res.status(validation.status).json({ error: validation.error });
  }

  const { id } = req.params;
  const { full_name, email } = req.body;

  try {
    const existing = await pool.query('SELECT * FROM people WHERE id = $1', [id]);
    if (existing.rows.length === 0) {
      return res.status(404).json({ error: 'PERSON_NOT_FOUND' });
    }

    const result = await pool.query(
      'UPDATE people SET full_name = $1, email = $2 WHERE id = $3 RETURNING *',
      [full_name.trim(), email.trim().toLowerCase(), id]
    );
    res.status(200).json(result.rows[0]);
  } catch (err) {
    if (err.code === '23505') {
      return res.status(409).json({ error: 'EMAIL_ALREADY_EXISTS' });
    }
    console.error(err);
    res.status(500).json({ error: 'SERVER_ERROR' });
  }
});

// DELETE /api/people/:id - Delete person
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('DELETE FROM people WHERE id = $1 RETURNING *', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'PERSON_NOT_FOUND' });
    }
    res.status(200).json({ message: 'Person deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'SERVER_ERROR' });
  }
});

module.exports = router;
