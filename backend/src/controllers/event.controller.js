const { PrismaClient } = require('@prisma/client');
const { validationResult } = require('express-validator');

const prisma = new PrismaClient();

// Get all events with filters
exports.getAllEvents = async (req, res) => {
  try {
    const { 
      zoneId, 
      status = 'UPCOMING', 
      isCitywide,
      limit = 20, 
      offset = 0,
      sortBy = 'eventDate',
      order = 'asc'
    } = req.query;

    const where = {};
    
    if (zoneId) where.zoneId = parseInt(zoneId);
    if (status) where.status = status;
    if (isCitywide !== undefined) where.isCitywide = isCitywide === 'true';

    const events = await prisma.event.findMany({
      where,
      include: {
        zone: true,
        creator: {
          select: {
            id: true,
            firstName: true,
            lastName: true
          }
        },
        _count: {
          select: {
            registrations: true
          }
        }
      },
      orderBy: { [sortBy]: order },
      take: parseInt(limit),
      skip: parseInt(offset)
    });

    const total = await prisma.event.count({ where });

    // Add registration status for authenticated users
    const eventsWithStatus = await Promise.all(events.map(async (event) => {
      let userRegistration = null;
      if (req.user) {
        userRegistration = await prisma.eventRegistration.findUnique({
          where: {
            eventId_userId: {
              eventId: event.id,
              userId: req.user.id
            }
          }
        });
      }

      return {
        ...event,
        registeredCount: event._count.registrations,
        isUserRegistered: !!userRegistration,
        userRegistrationStatus: userRegistration?.status || null
      };
    }));

    res.json({
      events: eventsWithStatus,
      total,
      limit: parseInt(limit),
      offset: parseInt(offset)
    });
  } catch (error) {
    console.error('Get events error:', error);
    res.status(500).json({ error: 'Failed to fetch events' });
  }
};

// Get single event by ID
exports.getEventById = async (req, res) => {
  try {
    const { id } = req.params;

    const event = await prisma.event.findUnique({
      where: { id: parseInt(id) },
      include: {
        zone: true,
        creator: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            role: true
          }
        },
        _count: {
          select: {
            registrations: true,
            gallery: true
          }
        }
      }
    });

    if (!event) {
      return res.status(404).json({ error: 'Event not found' });
    }

    // Check if user is registered
    let userRegistration = null;
    if (req.user) {
      userRegistration = await prisma.eventRegistration.findUnique({
        where: {
          eventId_userId: {
            eventId: event.id,
            userId: req.user.id
          }
        }
      });
    }

    res.json({
      ...event,
      registeredCount: event._count.registrations,
      photoCount: event._count.gallery,
      isUserRegistered: !!userRegistration,
      userRegistrationStatus: userRegistration?.status || null
    });
  } catch (error) {
    console.error('Get event error:', error);
    res.status(500).json({ error: 'Failed to fetch event' });
  }
};

// Create new event
exports.createEvent = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const {
      title,
      description,
      category,
      zoneId,
      isCitywide,
      eventDate,
      startTime,
      endTime,
      meetingPoint,
      locationLat,
      locationLng,
      maxParticipants
    } = req.body;

    // Validate permissions
    if (req.user.role === 'ZONE_COORDINATOR' && !zoneId) {
      return res.status(400).json({ error: 'Zone coordinators must specify a zone' });
    }

    if (req.user.role === 'ZONE_COORDINATOR' && zoneId !== req.user.zoneId) {
      return res.status(403).json({ error: 'You can only create events for your zone' });
    }

    const event = await prisma.event.create({
      data: {
        title,
        description,
        category,
        zoneId: zoneId ? parseInt(zoneId) : null,
        isCitywide: isCitywide || false,
        eventDate: new Date(eventDate),
        startTime,
        endTime,
        meetingPoint,
        locationLat: locationLat ? parseFloat(locationLat) : null,
        locationLng: locationLng ? parseFloat(locationLng) : null,
        maxParticipants: maxParticipants ? parseInt(maxParticipants) : null,
        createdBy: req.user.id
      },
      include: {
        zone: true,
        creator: {
          select: {
            id: true,
            firstName: true,
            lastName: true
          }
        }
      }
    });

    res.status(201).json({
      message: 'Event created successfully',
      event
    });
  } catch (error) {
    console.error('Create event error:', error);
    res.status(500).json({ error: 'Failed to create event' });
  }
};

// Update event
exports.updateEvent = async (req, res) => {
  try {
    const { id } = req.params;
    
    const event = await prisma.event.findUnique({
      where: { id: parseInt(id) }
    });

    if (!event) {
      return res.status(404).json({ error: 'Event not found' });
    }

    // Check permissions
    if (req.user.role === 'ZONE_COORDINATOR') {
      if (event.createdBy !== req.user.id && event.zoneId !== req.user.zoneId) {
        return res.status(403).json({ error: 'Insufficient permissions' });
      }
    }

    const updatedEvent = await prisma.event.update({
      where: { id: parseInt(id) },
      data: {
        ...req.body,
        eventDate: req.body.eventDate ? new Date(req.body.eventDate) : undefined
      },
      include: {
        zone: true,
        creator: {
          select: {
            id: true,
            firstName: true,
            lastName: true
          }
        }
      }
    });

    res.json({
      message: 'Event updated successfully',
      event: updatedEvent
    });
  } catch (error) {
    console.error('Update event error:', error);
    res.status(500).json({ error: 'Failed to update event' });
  }
};

// Delete event
exports.deleteEvent = async (req, res) => {
  try {
    const { id } = req.params;

    const event = await prisma.event.findUnique({
      where: { id: parseInt(id) }
    });

    if (!event) {
      return res.status(404).json({ error: 'Event not found' });
    }

    await prisma.event.delete({
      where: { id: parseInt(id) }
    });

    res.json({ message: 'Event deleted successfully' });
  } catch (error) {
    console.error('Delete event error:', error);
    res.status(500).json({ error: 'Failed to delete event' });
  }
};

// Register for event
exports.registerForEvent = async (req, res) => {
  try {
    const { id } = req.params;

    const event = await prisma.event.findUnique({
      where: { id: parseInt(id) },
      include: {
        _count: {
          select: { registrations: true }
        }
      }
    });

    if (!event) {
      return res.status(404).json({ error: 'Event not found' });
    }

    if (event.status !== 'UPCOMING') {
      return res.status(400).json({ error: 'Cannot register for this event' });
    }

    // Check if already registered
    const existing = await prisma.eventRegistration.findUnique({
      where: {
        eventId_userId: {
          eventId: event.id,
          userId: req.user.id
        }
      }
    });

    if (existing) {
      return res.status(400).json({ error: 'Already registered for this event' });
    }

    // Check capacity
    if (event.maxParticipants && event._count.registrations >= event.maxParticipants) {
      return res.status(400).json({ error: 'Event is full' });
    }

    const registration = await prisma.eventRegistration.create({
      data: {
        eventId: event.id,
        userId: req.user.id
      }
    });

    // TODO: Send confirmation email/SMS

    res.status(201).json({
      message: 'Successfully registered for event',
      registration
    });
  } catch (error) {
    console.error('Register event error:', error);
    res.status(500).json({ error: 'Failed to register for event' });
  }
};

// Cancel registration
exports.cancelRegistration = async (req, res) => {
  try {
    const { id } = req.params;

    const registration = await prisma.eventRegistration.findUnique({
      where: {
        eventId_userId: {
          eventId: parseInt(id),
          userId: req.user.id
        }
      }
    });

    if (!registration) {
      return res.status(404).json({ error: 'Registration not found' });
    }

    await prisma.eventRegistration.delete({
      where: {
        eventId_userId: {
          eventId: parseInt(id),
          userId: req.user.id
        }
      }
    });

    res.json({ message: 'Registration cancelled successfully' });
  } catch (error) {
    console.error('Cancel registration error:', error);
    res.status(500).json({ error: 'Failed to cancel registration' });
  }
};

// Mark attendance
exports.markAttendance = async (req, res) => {
  try {
    const { id } = req.params;
    const { userId, hoursContributed } = req.body;

    const event = await prisma.event.findUnique({
      where: { id: parseInt(id) }
    });

    if (!event) {
      return res.status(404).json({ error: 'Event not found' });
    }

    // Check if registration exists
    const registration = await prisma.eventRegistration.findUnique({
      where: {
        eventId_userId: {
          eventId: event.id,
          userId: parseInt(userId)
        }
      }
    });

    if (!registration) {
      return res.status(404).json({ error: 'User not registered for this event' });
    }

    // Create or update attendance
    const attendance = await prisma.attendance.upsert({
      where: {
        eventId_userId: {
          eventId: event.id,
          userId: parseInt(userId)
        }
      },
      update: {
        checkedIn: true,
        checkInTime: new Date(),
        hoursContributed: hoursContributed ? parseFloat(hoursContributed) : null
      },
      create: {
        eventId: event.id,
        userId: parseInt(userId),
        checkedIn: true,
        checkInTime: new Date(),
        hoursContributed: hoursContributed ? parseFloat(hoursContributed) : null
      }
    });

    // Update user profile stats
    if (hoursContributed) {
      await prisma.userProfile.update({
        where: { userId: parseInt(userId) },
        data: {
          totalEvents: { increment: 1 },
          totalHours: { increment: parseFloat(hoursContributed) }
        }
      });
    }

    res.json({
      message: 'Attendance marked successfully',
      attendance
    });
  } catch (error) {
    console.error('Mark attendance error:', error);
    res.status(500).json({ error: 'Failed to mark attendance' });
  }
};

// Get event registrations
exports.getEventRegistrations = async (req, res) => {
  try {
    const { id } = req.params;

    const event = await prisma.event.findUnique({
      where: { id: parseInt(id) }
    });

    if (!event) {
      return res.status(404).json({ error: 'Event not found' });
    }

    const registrations = await prisma.eventRegistration.findMany({
      where: { eventId: event.id },
      include: {
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
            phone: true,
            zone: true
          }
        }
      },
      orderBy: { registrationDate: 'asc' }
    });

    res.json({ registrations });
  } catch (error) {
    console.error('Get registrations error:', error);
    res.status(500).json({ error: 'Failed to fetch registrations' });
  }
};
