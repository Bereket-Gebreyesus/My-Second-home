import express from 'express';
import { body, validationResult } from 'express-validator';
import User from '../models/User.js';
import { protect, signToken } from '../middleware/auth.js';

const router = express.Router();

function validate(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400).json({ message: errors.array()[0].msg, errors: errors.array() });
    return false;
  }
  return true;
}

router.post(
  '/register',
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  async (req, res) => {
    if (!validate(req, res)) return;
    try {
      const { name, email, password, role, phone } = req.body;
      const exists = await User.findOne({ email: email.toLowerCase() });
      if (exists) return res.status(400).json({ message: 'Email already registered' });

      const user = await User.create({
        name,
        email,
        password,
        role: role || 'seeker',
        phone: phone || '',
      });

      const token = signToken(user._id);
      res.status(201).json({ token, user: user.toPublic() });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  }
);

router.post(
  '/login',
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').notEmpty().withMessage('Password is required'),
  async (req, res) => {
    if (!validate(req, res)) return;
    try {
      const { email, password } = req.body;
      const user = await User.findOne({ email: email.toLowerCase() });
      if (!user || !(await user.comparePassword(password))) {
        return res.status(401).json({ message: 'Invalid email or password' });
      }
      const token = signToken(user._id);
      res.json({ token, user: user.toPublic() });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  }
);

router.get('/me', protect, async (req, res) => {
  res.json({ user: req.user.toPublic() });
});

router.put('/me', protect, async (req, res) => {
  try {
    const { name, phone, bio, role, avatar, occupation, age, languages, city, lookingFor } = req.body;
    if (name !== undefined) req.user.name = name;
    if (phone !== undefined) req.user.phone = phone;
    if (bio !== undefined) req.user.bio = bio;
    if (role !== undefined) req.user.role = role;
    if (avatar !== undefined) req.user.avatar = avatar;
    if (occupation !== undefined) req.user.occupation = occupation;
    if (age !== undefined) req.user.age = age === '' ? undefined : Number(age);
    if (city !== undefined) req.user.city = city;
    if (lookingFor !== undefined) req.user.lookingFor = lookingFor;
    if (languages !== undefined) {
      req.user.languages = Array.isArray(languages)
        ? languages
        : String(languages)
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean);
    }
    await req.user.save();
    res.json({ user: req.user.toPublic() });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/favorites/:listingId', protect, async (req, res) => {
  try {
    const id = req.params.listingId;
    const idx = req.user.favorites.findIndex((f) => f.toString() === id);
    if (idx >= 0) {
      req.user.favorites.splice(idx, 1);
    } else {
      req.user.favorites.push(id);
    }
    await req.user.save();
    res.json({ favorites: req.user.favorites });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
