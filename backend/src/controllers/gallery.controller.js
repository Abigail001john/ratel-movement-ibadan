const { PrismaClient } = require('@prisma/client');
const cloudinary = require('../config/cloudinary');

const prisma = new PrismaClient();

// Get all photos
exports.getAllPhotos = async (req, res) => {
  try {
    const { eventId, isFeatured, limit = 50, offset = 0 } = req.query;

    const where = { isApproved: true };
    if (eventId) where.eventId = parseInt(eventId);
    if (isFeatured !== undefined) where.isFeatured = isFeatured === 'true';

    const photos = await prisma.gallery.findMany({
      where,
      include: {
        event: {
          select: {
            id: true,
            title: true,
            eventDate: true
          }
        },
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true
          }
        }
      },
      orderBy: { createdAt: 'desc' },
      take: parseInt(limit),
      skip: parseInt(offset)
    });

    const total = await prisma.gallery.count({ where });

    res.json({ photos, total });
  } catch (error) {
    console.error('Get photos error:', error);
    res.status(500).json({ error: 'Failed to fetch photos' });
  }
};

// Upload photo
exports.uploadPhoto = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const { eventId, caption } = req.body;

    // Upload to Cloudinary
    const result = await cloudinary.uploader.upload(req.file.path, {
      folder: 'ratel-ibadan/gallery',
      transformation: [
        { width: 1200, height: 1200, crop: 'limit' },
        { quality: 'auto' }
      ]
    });

    const photo = await prisma.gallery.create({
      data: {
        eventId: eventId ? parseInt(eventId) : null,
        uploadedBy: req.user.id,
        fileUrl: result.secure_url,
        caption: caption || null,
        isApproved: true // Auto-approve for now
      },
      include: {
        event: true,
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true
          }
        }
      }
    });

    res.status(201).json({
      message: 'Photo uploaded successfully',
      photo
    });
  } catch (error) {
    console.error('Upload photo error:', error);
    res.status(500).json({ error: 'Failed to upload photo' });
  }
};

// Delete photo
exports.deletePhoto = async (req, res) => {
  try {
    const { id } = req.params;

    const photo = await prisma.gallery.findUnique({
      where: { id: parseInt(id) }
    });

    if (!photo) {
      return res.status(404).json({ error: 'Photo not found' });
    }

    // Check permissions
    if (photo.uploadedBy !== req.user.id && !['ADMIN', 'STATE_COORDINATOR'].includes(req.user.role)) {
      return res.status(403).json({ error: 'Insufficient permissions' });
    }

    await prisma.gallery.delete({
      where: { id: parseInt(id) }
    });

    res.json({ message: 'Photo deleted successfully' });
  } catch (error) {
    console.error('Delete photo error:', error);
    res.status(500).json({ error: 'Failed to delete photo' });
  }
};

// Toggle featured status
exports.toggleFeatured = async (req, res) => {
  try {
    const { id } = req.params;

    const photo = await prisma.gallery.findUnique({
      where: { id: parseInt(id) }
    });

    if (!photo) {
      return res.status(404).json({ error: 'Photo not found' });
    }

    const updated = await prisma.gallery.update({
      where: { id: parseInt(id) },
      data: { isFeatured: !photo.isFeatured }
    });

    res.json({
      message: `Photo ${updated.isFeatured ? 'featured' : 'unfeatured'} successfully`,
      photo: updated
    });
  } catch (error) {
    console.error('Toggle featured error:', error);
    res.status(500).json({ error: 'Failed to update photo' });
  }
};

// Approve photo
exports.approvePhoto = async (req, res) => {
  try {
    const { id } = req.params;

    const photo = await prisma.gallery.update({
      where: { id: parseInt(id) },
      data: { isApproved: true }
    });

    res.json({
      message: 'Photo approved successfully',
      photo
    });
  } catch (error) {
    console.error('Approve photo error:', error);
    res.status(500).json({ error: 'Failed to approve photo' });
  }
};
