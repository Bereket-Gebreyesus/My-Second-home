import express from 'express';
import Message from '../models/Message.js';
import Listing from '../models/Listing.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.get('/unread-count', async (req, res) => {
  try {
    const count = await Message.countDocuments({ to: req.user._id, read: false });
    res.json({ count });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/', async (req, res) => {
  try {
    const messages = await Message.find({
      $or: [{ from: req.user._id }, { to: req.user._id }],
    })
      .sort({ createdAt: -1 })
      .populate('from', 'name email avatar')
      .populate('to', 'name email avatar')
      .populate('listing', 'title city rent images landlord');
    res.json({ messages });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const { listingId, body, subject, toUserId } = req.body;
    if (!listingId || !body?.trim()) {
      return res.status(400).json({ message: 'Listing and message body are required' });
    }

    const listing = await Listing.findById(listingId);
    if (!listing) return res.status(404).json({ message: 'Listing not found' });

    const landlordId = listing.landlord.toString();
    const me = req.user._id.toString();
    let to = landlordId;

    if (toUserId) {
      if (landlordId !== me) {
        return res.status(403).json({ message: 'Only the landlord can reply in this thread' });
      }
      if (toUserId === me) {
        return res.status(400).json({ message: 'You cannot message yourself' });
      }
      to = toUserId;
    } else if (landlordId === me) {
      return res.status(400).json({ message: 'Choose a seeker to reply to' });
    }

    const message = await Message.create({
      listing: listing._id,
      from: req.user._id,
      to,
      subject: subject || `Interest in: ${listing.title}`,
      body: body.trim(),
    });

    const populated = await message.populate([
      { path: 'from', select: 'name email avatar' },
      { path: 'to', select: 'name email avatar' },
      { path: 'listing', select: 'title city rent images landlord' },
    ]);

    res.status(201).json({ message: populated });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.patch('/:id/read', async (req, res) => {
  try {
    const message = await Message.findById(req.params.id);
    if (!message) return res.status(404).json({ message: 'Message not found' });
    if (message.to.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not allowed' });
    }
    message.read = true;
    await message.save();
    res.json({ message });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
