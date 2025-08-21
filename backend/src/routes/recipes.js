import { Router } from 'express';
import Recipe from '../models/Recipe.js';

const router = Router();

function parseOpValue(s) {
  if (!s || typeof s !== 'string') return null;
  const m = s.trim().match(/^(>=|<=|>|<|=)?\s*([0-9]+(?:\.[0-9]+)?)$/);
  if (!m) return null;
  return { op: m[1] || '=', val: Number(m[2]) };
}

function applyNumeric(q, field, spec) {
  const pv = parseOpValue(spec);
  if (!pv) return;
  const map = { '>=': '$gte', '<=': '$lte', '>': '$gt', '<': '$lt', '=': '$eq' };
  q[field] = { [map[pv.op]]: pv.val };
}

router.get('/', async (req, res) => {
  const page = Math.max(1, parseInt(req.query.page ?? '1', 10));
  const limit = Math.max(1, parseInt(req.query.limit ?? '10', 10));
  const skip = (page - 1) * limit;

  const [total, data] = await Promise.all([
    Recipe.countDocuments({}),
    Recipe.find({}).sort({ rating: -1, _id: 1 }).skip(skip).limit(limit).lean()
  ]);

  res.json({ page, limit, total, data });
});

router.get('/search', async (req, res) => {
  const { title, cuisine, rating, total_time, calories } = req.query;
  const page = Math.max(1, parseInt(req.query.page ?? '1', 10));
  const limit = Math.max(1, parseInt(req.query.limit ?? '10', 10));
  const skip = (page - 1) * limit;

  const q = {};
  if (title && String(title).trim() !== '') {
    // regex for contains, case-insensitive
    q.title = { $regex: String(title), $options: 'i' };
  }
  if (cuisine && String(cuisine).trim() !== '') {
    q.cuisine = String(cuisine);
  }
  applyNumeric(q, 'total_time', total_time);
  applyNumeric(q, 'rating', rating);
  applyNumeric(q, 'calories_numeric', calories);

  const [total, data] = await Promise.all([
    Recipe.countDocuments(q),
    Recipe.find(q).sort({ rating: -1, _id: 1 }).skip(skip).limit(limit).lean()
  ]);

  res.json({ page, limit, total, data });
});

export default router;
