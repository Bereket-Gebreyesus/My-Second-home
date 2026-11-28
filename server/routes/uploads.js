import express from 'express';
import multer from 'multer';
import { protect } from '../middleware/auth.js';
import { isCloudinaryConfigured, uploadBuffer } from '../config/cloudinary.js';

const router = express.Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024, files: 8 },
  fileFilter(_req, file, cb) {
    if (!file.mimetype.startsWith('image/')) {
      return cb(new Error('Only image files are allowed'));
    }
    cb(null, true);
  },
});

router.get('/status', (_req, res) => {
  res.json({ configured: isCloudinaryConfigured() });
});

router.post('/', protect, (req, res) => {
  if (!isCloudinaryConfigured()) {
    return res.status(503).json({
      message:
        'Cloudinary is not configured. Add CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY and CLOUDINARY_API_SECRET to server/.env',
    });
  }

  upload.array('images', 8)(req, res, async (err) => {
    if (err) {
      return res.status(400).json({ message: err.message || 'Upload failed' });
    }

    if (!req.files?.length) {
      return res.status(400).json({ message: 'No images provided' });
    }

    try {
      const uploads = await Promise.all(
        req.files.map((file) => uploadBuffer(file.buffer, 'my-second-home/listings'))
      );

      res.status(201).json({
        urls: uploads.map((u) => u.secure_url),
        images: uploads.map((u) => ({
          url: u.secure_url,
          publicId: u.public_id,
          width: u.width,
          height: u.height,
        })),
      });
    } catch (uploadErr) {
      console.error(uploadErr);
      res.status(500).json({ message: uploadErr.message || 'Cloudinary upload failed' });
    }
  });
});

export default router;
