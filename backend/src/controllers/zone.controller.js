const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

// Get all zones
exports.getAllZones = async (req, res) => {
  try {
    const zones = await prisma.zone.findMany({
      where: { isActive: true },
      include: {
        coordinator: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
            phone: true
          }
        },
        _count: {
          select: {
            users: true,
            events: true
          }
        }
      },
      orderBy: { name: 'asc' }
    });

    res.json({ zones });
  } catch (error) {
    console.error('Get zones error:', error);
    res.status(500).json({ error: 'Failed to fetch zones' });
  }
};

// Get zone by ID
exports.getZoneById = async (req, res) => {
  try {
    const { id } = req.params;

    const zone = await prisma.zone.findUnique({
      where: { id: parseInt(id) },
      include: {
        coordinator: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
            phone: true
          }
        },
        _count: {
          select: {
            users: true,
            events: true,
            communityRequests: true
          }
        }
      }
    });

    if (!zone) {
      return res.status(404).json({ error: 'Zone not found' });
    }

    res.json(zone);
  } catch (error) {
    console.error('Get zone error:', error);
    res.status(500).json({ error: 'Failed to fetch zone' });
  }
};

// Create zone
exports.createZone = async (req, res) => {
  try {
    const { name, description, coordinatorId, latitude, longitude } = req.body;

    const zone = await prisma.zone.create({
      data: {
        name,
        description,
        coordinatorId: coordinatorId ? parseInt(coordinatorId) : null,
        latitude: latitude ? parseFloat(latitude) : null,
        longitude: longitude ? parseFloat(longitude) : null
      },
      include: {
        coordinator: true
      }
    });

    res.status(201).json({
      message: 'Zone created successfully',
      zone
    });
  } catch (error) {
    console.error('Create zone error:', error);
    res.status(500).json({ error: 'Failed to create zone' });
  }
};

// Update zone
exports.updateZone = async (req, res) => {
  try {
    const { id } = req.params;

    const zone = await prisma.zone.update({
      where: { id: parseInt(id) },
      data: req.body,
      include: {
        coordinator: true
      }
    });

    res.json({
      message: 'Zone updated successfully',
      zone
    });
  } catch (error) {
    console.error('Update zone error:', error);
    res.status(500).json({ error: 'Failed to update zone' });
  }
};
