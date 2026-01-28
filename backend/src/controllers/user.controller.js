const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

// Get current user
exports.getCurrentUser = async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      include: {
        zone: true,
        profile: true
      },
      select: {
        id: true,
        uuid: true,
        email: true,
        phone: true,
        firstName: true,
        lastName: true,
        role: true,
        emailVerified: true,
        phoneVerified: true,
        zone: true,
        profile: true,
        createdAt: true,
        lastLogin: true
      }
    });

    res.json(user);
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({ error: 'Failed to fetch user' });
  }
};

// Update current user
exports.updateCurrentUser = async (req, res) => {
  try {
    const { firstName, lastName, phone, zoneId, bio, profilePicture, notificationEmail, notificationSms } = req.body;

    const updates = {};
    if (firstName) updates.firstName = firstName;
    if (lastName) updates.lastName = lastName;
    if (phone) updates.phone = phone;
    if (zoneId) updates.zoneId = parseInt(zoneId);

    const user = await prisma.user.update({
      where: { id: req.user.id },
      data: updates,
      include: {
        zone: true,
        profile: true
      }
    });

    // Update profile if provided
    if (bio !== undefined || profilePicture !== undefined || notificationEmail !== undefined || notificationSms !== undefined) {
      const profileUpdates = {};
      if (bio !== undefined) profileUpdates.bio = bio;
      if (profilePicture !== undefined) profileUpdates.profilePicture = profilePicture;
      if (notificationEmail !== undefined) profileUpdates.notificationEmail = notificationEmail;
      if (notificationSms !== undefined) profileUpdates.notificationSms = notificationSms;

      await prisma.userProfile.update({
        where: { userId: req.user.id },
        data: profileUpdates
      });
    }

    res.json({
      message: 'Profile updated successfully',
      user
    });
  } catch (error) {
    console.error('Update user error:', error);
    res.status(500).json({ error: 'Failed to update profile' });
  }
};

// Get my events
exports.getMyEvents = async (req, res) => {
  try {
    const { status = 'all', limit = 20, offset = 0 } = req.query;

    const where = { userId: req.user.id };
    
    const registrations = await prisma.eventRegistration.findMany({
      where,
      include: {
        event: {
          include: {
            zone: true,
            _count: {
              select: { registrations: true }
            }
          }
        }
      },
      orderBy: { registrationDate: 'desc' },
      take: parseInt(limit),
      skip: parseInt(offset)
    });

    // Check attendance
    const eventsWithAttendance = await Promise.all(registrations.map(async (reg) => {
      const attendance = await prisma.attendance.findUnique({
        where: {
          eventId_userId: {
            eventId: reg.event.id,
            userId: req.user.id
          }
        }
      });

      return {
        ...reg.event,
        registrationStatus: reg.status,
        registrationDate: reg.registrationDate,
        attended: attendance?.checkedIn || false,
        hoursContributed: attendance?.hoursContributed || 0
      };
    }));

    res.json({ events: eventsWithAttendance });
  } catch (error) {
    console.error('Get my events error:', error);
    res.status(500).json({ error: 'Failed to fetch events' });
  }
};

// Get my stats
exports.getMyStats = async (req, res) => {
  try {
    const profile = await prisma.userProfile.findUnique({
      where: { userId: req.user.id }
    });

    const totalRegistrations = await prisma.eventRegistration.count({
      where: { userId: req.user.id }
    });

    const totalAttended = await prisma.attendance.count({
      where: { 
        userId: req.user.id,
        checkedIn: true
      }
    });

    const photosUploaded = await prisma.gallery.count({
      where: { uploadedBy: req.user.id }
    });

    res.json({
      totalEvents: profile?.totalEvents || 0,
      totalHours: profile?.totalHours || 0,
      level: profile?.level || 1,
      badges: profile?.badges || [],
      totalRegistrations,
      totalAttended,
      attendanceRate: totalRegistrations > 0 ? (totalAttended / totalRegistrations * 100).toFixed(1) : 0,
      photosUploaded
    });
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({ error: 'Failed to fetch statistics' });
  }
};

// Get all users (admin)
exports.getAllUsers = async (req, res) => {
  try {
    const { role, zoneId, search, limit = 50, offset = 0 } = req.query;

    const where = {};
    if (role) where.role = role;
    if (zoneId) where.zoneId = parseInt(zoneId);
    if (search) {
      where.OR = [
        { firstName: { contains: search, mode: 'insensitive' } },
        { lastName: { contains: search, mode: 'insensitive' } },
        { email: { contains: search, mode: 'insensitive' } },
        { phone: { contains: search, mode: 'insensitive' } }
      ];
    }

    const users = await prisma.user.findMany({
      where,
      include: {
        zone: true,
        profile: true
      },
      select: {
        id: true,
        uuid: true,
        email: true,
        phone: true,
        firstName: true,
        lastName: true,
        role: true,
        isActive: true,
        emailVerified: true,
        phoneVerified: true,
        zone: true,
        profile: true,
        createdAt: true,
        lastLogin: true
      },
      orderBy: { createdAt: 'desc' },
      take: parseInt(limit),
      skip: parseInt(offset)
    });

    const total = await prisma.user.count({ where });

    res.json({ users, total });
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({ error: 'Failed to fetch users' });
  }
};

// Get user by ID
exports.getUserById = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await prisma.user.findUnique({
      where: { id: parseInt(id) },
      include: {
        zone: true,
        profile: true
      },
      select: {
        id: true,
        uuid: true,
        email: true,
        phone: true,
        firstName: true,
        lastName: true,
        role: true,
        isActive: true,
        emailVerified: true,
        phoneVerified: true,
        zone: true,
        profile: true,
        createdAt: true,
        lastLogin: true
      }
    });

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json(user);
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({ error: 'Failed to fetch user' });
  }
};

// Update user role
exports.updateUserRole = async (req, res) => {
  try {
    const { id } = req.params;
    const { role } = req.body;

    const validRoles = ['VOLUNTEER', 'ZONE_COORDINATOR', 'STATE_COORDINATOR', 'ADMIN'];
    if (!validRoles.includes(role)) {
      return res.status(400).json({ error: 'Invalid role' });
    }

    const user = await prisma.user.update({
      where: { id: parseInt(id) },
      data: { role },
      include: { zone: true }
    });

    res.json({
      message: 'User role updated successfully',
      user
    });
  } catch (error) {
    console.error('Update role error:', error);
    res.status(500).json({ error: 'Failed to update role' });
  }
};

// Update user status
exports.updateUserStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { isActive } = req.body;

    const user = await prisma.user.update({
      where: { id: parseInt(id) },
      data: { isActive },
      include: { zone: true }
    });

    res.json({
      message: `User ${isActive ? 'activated' : 'deactivated'} successfully`,
      user
    });
  } catch (error) {
    console.error('Update status error:', error);
    res.status(500).json({ error: 'Failed to update status' });
  }
};
