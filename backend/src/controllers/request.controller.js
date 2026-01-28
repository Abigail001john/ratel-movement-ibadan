const { PrismaClient } = require('@prisma/client');
const { validationResult } = require('express-validator');

const prisma = new PrismaClient();

// Create community request (public)
exports.createRequest = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const {
      requesterName,
      requesterPhone,
      requesterEmail,
      zoneId,
      location,
      locationLat,
      locationLng,
      issueType,
      description,
      photos,
      urgency
    } = req.body;

    const request = await prisma.communityRequest.create({
      data: {
        requesterName,
        requesterPhone,
        requesterEmail,
        zoneId: zoneId ? parseInt(zoneId) : null,
        location,
        locationLat: locationLat ? parseFloat(locationLat) : null,
        locationLng: locationLng ? parseFloat(locationLng) : null,
        issueType,
        description,
        photos: photos || [],
        urgency: urgency || 'MEDIUM'
      }
    });

    // TODO: Send confirmation SMS/email

    res.status(201).json({
      message: 'Request submitted successfully',
      request: {
        uuid: request.uuid,
        status: request.status,
        createdAt: request.createdAt
      },
      trackingUrl: `/track/${request.uuid}`
    });
  } catch (error) {
    console.error('Create request error:', error);
    res.status(500).json({ error: 'Failed to submit request' });
  }
};

// Track request by UUID (public)
exports.trackRequest = async (req, res) => {
  try {
    const { uuid } = req.params;

    const request = await prisma.communityRequest.findUnique({
      where: { uuid },
      include: {
        zone: true
      }
    });

    if (!request) {
      return res.status(404).json({ error: 'Request not found' });
    }

    res.json({
      uuid: request.uuid,
      status: request.status,
      issueType: request.issueType,
      location: request.location,
      zone: request.zone,
      submittedAt: request.createdAt,
      reviewedAt: request.reviewedAt,
      completedAt: request.completedAt,
      photos: request.photos,
      afterPhotos: request.afterPhotos
    });
  } catch (error) {
    console.error('Track request error:', error);
    res.status(500).json({ error: 'Failed to track request' });
  }
};

// Get all requests (authenticated)
exports.getAllRequests = async (req, res) => {
  try {
    const { status, zoneId, urgency, limit = 50, offset = 0 } = req.query;

    const where = {};
    if (status) where.status = status;
    if (zoneId) where.zoneId = parseInt(zoneId);
    if (urgency) where.urgency = urgency;

    // Zone coordinators can only see their zone
    if (req.user.role === 'ZONE_COORDINATOR') {
      where.zoneId = req.user.zoneId;
    }

    const requests = await prisma.communityRequest.findMany({
      where,
      include: {
        zone: true,
        assignedUser: {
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

    const total = await prisma.communityRequest.count({ where });

    res.json({ requests, total });
  } catch (error) {
    console.error('Get requests error:', error);
    res.status(500).json({ error: 'Failed to fetch requests' });
  }
};

// Get request by ID
exports.getRequestById = async (req, res) => {
  try {
    const { id } = req.params;

    const request = await prisma.communityRequest.findUnique({
      where: { id: parseInt(id) },
      include: {
        zone: true,
        assignedUser: {
          select: {
            id: true,
            firstName: true,
            lastName: true
          }
        }
      }
    });

    if (!request) {
      return res.status(404).json({ error: 'Request not found' });
    }

    res.json(request);
  } catch (error) {
    console.error('Get request error:', error);
    res.status(500).json({ error: 'Failed to fetch request' });
  }
};

// Update request
exports.updateRequest = async (req, res) => {
  try {
    const { id } = req.params;

    const request = await prisma.communityRequest.update({
      where: { id: parseInt(id) },
      data: req.body,
      include: {
        zone: true
      }
    });

    res.json({
      message: 'Request updated successfully',
      request
    });
  } catch (error) {
    console.error('Update request error:', error);
    res.status(500).json({ error: 'Failed to update request' });
  }
};

// Approve request
exports.approveRequest = async (req, res) => {
  try {
    const { id } = req.params;

    const request = await prisma.communityRequest.update({
      where: { id: parseInt(id) },
      data: {
        status: 'APPROVED',
        reviewedAt: new Date(),
        assignedTo: req.user.id
      }
    });

    // TODO: Send approval notification

    res.json({
      message: 'Request approved successfully',
      request
    });
  } catch (error) {
    console.error('Approve request error:', error);
    res.status(500).json({ error: 'Failed to approve request' });
  }
};

// Reject request
exports.rejectRequest = async (req, res) => {
  try {
    const { id } = req.params;
    const { reason } = req.body;

    const request = await prisma.communityRequest.update({
      where: { id: parseInt(id) },
      data: {
        status: 'REJECTED',
        reviewedAt: new Date()
      }
    });

    // TODO: Send rejection notification with reason

    res.json({
      message: 'Request rejected',
      request
    });
  } catch (error) {
    console.error('Reject request error:', error);
    res.status(500).json({ error: 'Failed to reject request' });
  }
};
