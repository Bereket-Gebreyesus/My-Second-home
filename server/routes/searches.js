import express from 'express';
import SavedSearch from '../models/SavedSearch.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.get('/', async (req, res) => {
  try {
    const searches = await SavedSearch.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json({ searches });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const query = req.body.query || {};
    const label =
      req.body.label?.trim() ||
      [query.city, query.propertyType, query.maxRent ? `≤ €${query.maxRent}` : '']
        .filter(Boolean)
        .join(' · ') ||
      'Saved search';

    const search = await SavedSearch.create({
      user: req.user._id,
      label,
      query,
    });
    res.status(201).json({ search });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const search = await SavedSearch.findById(req.params.id);
    if (!search) return res.status(404).json({ message: 'Saved search not found' });
    if (search.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not allowed' });
    }
    await search.deleteOne();
    res.json({ message: 'Saved search removed' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
