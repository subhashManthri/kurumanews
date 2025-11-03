const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs').promises;
const passport = require('passport');
const { body, validationResult } = require('express-validator');
const sharp = require('sharp');

const router = express.Router();

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: async (req, file, cb) => {
    const uploadPath = path.join(__dirname, '../uploads');
    try {
      await fs.mkdir(uploadPath, { recursive: true });
      cb(null, uploadPath);
    } catch (error) {
      cb(error, null);
    }
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage,
  limits: {
    fileSize: 50 * 1024 * 1024, // 50MB limit
  },
  fileFilter: (req, file, cb) => {
    // Allow images and videos
    if (file.mimetype.startsWith('image/') || file.mimetype.startsWith('video/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image and video files are allowed'), false);
    }
  }
});

// Upload single file
router.post('/upload',
  passport.authenticate('jwt', { session: false }),
  upload.single('file'),
  async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: 'No file uploaded' });
      }

      const file = req.file;
      const fileUrl = `/uploads/${file.filename}`;
      
      let thumbnailUrl = null;

      // Generate thumbnail for images
      if (file.mimetype.startsWith('image/')) {
        const thumbnailPath = path.join(
          path.dirname(file.path),
          'thumb_' + file.filename
        );

        await sharp(file.path)
          .resize(300, 200, { 
            fit: 'cover',
            position: 'center'
          })
          .jpeg({ quality: 80 })
          .toFile(thumbnailPath);

        thumbnailUrl = `/uploads/thumb_${file.filename}`;
      }

      res.json({
        message: 'File uploaded successfully',
        file: {
          originalName: file.originalname,
          filename: file.filename,
          url: fileUrl,
          thumbnail: thumbnailUrl,
          size: file.size,
          mimetype: file.mimetype
        }
      });
    } catch (error) {
      console.error('Upload error:', error);
      res.status(500).json({ message: 'Upload failed', error: error.message });
    }
  }
);

// Upload multiple files
router.post('/upload-multiple',
  passport.authenticate('jwt', { session: false }),
  upload.array('files', 10), // Max 10 files
  async (req, res) => {
    try {
      if (!req.files || req.files.length === 0) {
        return res.status(400).json({ message: 'No files uploaded' });
      }

      const uploadedFiles = [];

      for (const file of req.files) {
        const fileUrl = `/uploads/${file.filename}`;
        let thumbnailUrl = null;

        // Generate thumbnail for images
        if (file.mimetype.startsWith('image/')) {
          const thumbnailPath = path.join(
            path.dirname(file.path),
            'thumb_' + file.filename
          );

          await sharp(file.path)
            .resize(300, 200, { 
              fit: 'cover',
              position: 'center'
            })
            .jpeg({ quality: 80 })
            .toFile(thumbnailPath);

          thumbnailUrl = `/uploads/thumb_${file.filename}`;
        }

        uploadedFiles.push({
          originalName: file.originalname,
          filename: file.filename,
          url: fileUrl,
          thumbnail: thumbnailUrl,
          size: file.size,
          mimetype: file.mimetype
        });
      }

      res.json({
        message: 'Files uploaded successfully',
        files: uploadedFiles
      });
    } catch (error) {
      console.error('Multiple upload error:', error);
      res.status(500).json({ message: 'Upload failed', error: error.message });
    }
  }
);

// Delete file
router.delete('/:filename',
  passport.authenticate('jwt', { session: false }),
  async (req, res) => {
    try {
      const filename = req.params.filename;
      const filePath = path.join(__dirname, '../uploads', filename);
      const thumbnailPath = path.join(__dirname, '../uploads', 'thumb_' + filename);

      // Delete main file
      try {
        await fs.unlink(filePath);
      } catch (error) {
        // File might not exist
      }

      // Delete thumbnail if exists
      try {
        await fs.unlink(thumbnailPath);
      } catch (error) {
        // Thumbnail might not exist
      }

      res.json({ message: 'File deleted successfully' });
    } catch (error) {
      console.error('Delete file error:', error);
      res.status(500).json({ message: 'Delete failed', error: error.message });
    }
  }
);

module.exports = router;