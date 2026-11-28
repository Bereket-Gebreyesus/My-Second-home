import express from 'express';
import Listing from '../models/Listing.js';
import { protect, optionalAuth } from '../middleware/auth.js';

const router = express.Router();

function escapeReg(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const CITIES = [
  'Amsterdam',
  'Rotterdam',
  'Utrecht',
  'The Hague',
  'Eindhoven',
  'Groningen',
  'Maastricht',
  'Delft',
  'Nijmegen',
  'Leiden',
];

router.get('/meta/cities', async (_req, res) => {
  try {
    const counts = await Listing.aggregate([
      { $match: { status: 'active' } },
      { $group: { _id: '$city', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]);
    const map = Object.fromEntries(counts.map((c) => [c._id, c.count]));
    res.json(
      CITIES.map((city) => ({
        city,
        count: map[city] || 0,
      }))
    );
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/', optionalAuth, async (req, res) => {
  try {
    const {
      city,
      propertyType,
      maxRent,
      minRent,
      minSize,
      furnished,
      genderPreference,
      rentalTerm,
      suitableFor,
      pets,
      registration,
      internet,
      availableBy,
      q,
      sort = 'newest',
      page = 1,
      limit = 12,
    } = req.query;

    const filter = { status: 'active' };

    if (city) filter.city = new RegExp(`^${escapeReg(city.trim())}$`, 'i');
    if (propertyType && propertyType !== 'all') filter.propertyType = propertyType;
    if (maxRent) filter.rent = { ...filter.rent, $lte: Number(maxRent) };
    if (minRent) filter.rent = { ...filter.rent, $gte: Number(minRent) };
    if (minSize) filter.size = { $gte: Number(minSize) };
    if (furnished === 'true') filter.furnished = true;
    if (genderPreference && genderPreference !== 'any') {
      filter.genderPreference = { $in: [genderPreference, 'any'] };
    }
    if (rentalTerm && rentalTerm !== 'all') filter.rentalTerm = rentalTerm;
    if (suitableFor) filter.suitableFor = suitableFor;
    if (pets === 'true') filter.petsAllowed = true;
    if (registration === 'true') filter.registrationAllowed = true;
    if (internet === 'true') filter.internetIncluded = true;
    if (availableBy) filter.availableFrom = { $lte: new Date(availableBy) };
    if (q) {
      const pattern = new RegExp(escapeReg(q.trim()), 'i');
      filter.$or = [{ title: pattern }, { description: pattern }, { neighborhood: pattern }, { city: pattern }];
    }

    let sortOpt = { createdAt: -1 };
    if (sort === 'price_asc') sortOpt = { rent: 1 };
    if (sort === 'price_desc') sortOpt = { rent: -1 };
    if (sort === 'size_desc') sortOpt = { size: -1 };

    const pageNum = Math.max(1, Number(page));
    const limitNum = Math.min(48, Math.max(1, Number(limit)));
    const skip = (pageNum - 1) * limitNum;

    const [items, total] = await Promise.all([
      Listing.find(filter)
        .sort(sortOpt)
        .skip(skip)
        .limit(limitNum)
        .populate('landlord', 'name email phone avatar')
        .lean(),
      Listing.countDocuments(filter),
    ]);

    res.json({
      items,
      total,
      page: pageNum,
      pages: Math.ceil(total / limitNum) || 1,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/mine', protect, async (req, res) => {
  try {
    const items = await Listing.find({ landlord: req.user._id }).sort({ createdAt: -1 });
    res.json({ items });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/favorites', protect, async (req, res) => {
  try {
    const items = await Listing.find({
      _id: { $in: req.user.favorites },
      status: 'active',
    }).populate('landlord', 'name');
    res.json({ items });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/:id', optionalAuth, async (req, res) => {
  try {
    const listing = await Listing.findByIdAndUpdate(
      req.params.id,
      { $inc: { views: 1 } },
      { new: true }
    ).populate('landlord', 'name email phone bio avatar createdAt');

    if (!listing) return res.status(404).json({ message: 'Listing not found' });
    res.json({ listing });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/', protect, async (req, res) => {
  try {
    const data = { ...req.body, landlord: req.user._id };
    if (!data.images?.length) {
      data.images = [
        `https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80`,
      ];
    }
    const listing = await Listing.create(data);
    if (req.user.role === 'seeker') {
      req.user.role = 'both';
      await req.user.save();
    }
    res.status(201).json({ listing });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.put('/:id', protect, async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id);
    if (!listing) return res.status(404).json({ message: 'Listing not found' });
    if (listing.landlord.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not allowed' });
    }

    const fields = [
      'title',
      'description',
      'propertyType',
      'city',
      'address',
      'postalCode',
      'neighborhood',
      'rent',
      'deposit',
      'utilities',
      'size',
      'rooms',
      'furnished',
      'genderPreference',
      'rentalTerm',
      'suitableFor',
      'petsAllowed',
      'smokingAllowed',
      'registrationAllowed',
      'internetIncluded',
      'occupants',
      'energyLabel',
      'availableFrom',
      'images',
      'amenities',
      'status',
    ];
    fields.forEach((f) => {
      if (req.body[f] !== undefined) listing[f] = req.body[f];
    });
    await listing.save();
    res.json({ listing });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.delete('/:id', protect, async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id);
    if (!listing) return res.status(404).json({ message: 'Listing not found' });
    if (listing.landlord.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not allowed' });
    }
    await listing.deleteOne();
    res.json({ message: 'Listing deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
