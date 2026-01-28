const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

// Get overview statistics
exports.getOverview = async (req, res) => {
  try {
    // Total volunteers
    const totalVolunteers = await prisma.user.count({
      where: { role: 'VOLUNTEER', isActive: true }
    });

    // Total events
    const totalEvents = await prisma.event.count();
    const completedEvents = await prisma.event.count({
      where: { status: 'COMPLETED' }
    });
    const upcomingEvents = await prisma.event.count({
      where: { status: 'UPCOMING' }
    });

    // Total registrations
    const totalRegistrations = await prisma.eventRegistration.count();

    // Total attendance
    const totalAttendance = await prisma.attendance.count({
      where: { checkedIn: true }
    });

    // Total hours contributed
    const hoursResult = await prisma.attendance.aggregate({
      _sum: { hoursContributed: true },
      where: { checkedIn: true }
    });

    // Photos uploaded
    const totalPhotos = await prisma.gallery.count({
      where: { isApproved: true }
    });

    // Community requests
    const totalRequests = await prisma.communityRequest.count();
    const completedRequests = await prisma.communityRequest.count({
      where: { status: 'COMPLETED' }
    });

    // Impact metrics from event reports
    const impactMetrics = await prisma.eventReport.aggregate({
      _sum: {
        totalAttended: true,
        trashCollected: true,
        drainagesCleared: true
      }
    });

    // Active zones
    const activeZones = await prisma.zone.count({
      where: { isActive: true }
    });

    res.json({
      volunteers: {
        total: totalVolunteers,
        active: totalVolunteers // Could add logic for active in last 30 days
      },
      events: {
        total: totalEvents,
        completed: completedEvents,
        upcoming: upcomingEvents
      },
      participation: {
        registrations: totalRegistrations,
        attendance: totalAttendance,
        attendanceRate: totalRegistrations > 0 
          ? ((totalAttendance / totalRegistrations) * 100).toFixed(1) 
          : 0
      },
      impact: {
        hoursContributed: hoursResult._sum.hoursContributed || 0,
        peopleAttended: impactMetrics._sum.totalAttended || 0,
        trashCollected: impactMetrics._sum.trashCollected || 0,
        drainagesCleared: impactMetrics._sum.drainagesCleared || 0
      },
      community: {
        photosUploaded: totalPhotos,
        requestsReceived: totalRequests,
        requestsCompleted: completedRequests
      },
      zones: {
        total: activeZones
      }
    });
  } catch (error) {
    console.error('Get overview error:', error);
    res.status(500).json({ error: 'Failed to fetch statistics' });
  }
};

// Get zone statistics
exports.getZoneStats = async (req, res) => {
  try {
    const zones = await prisma.zone.findMany({
      where: { isActive: true },
      include: {
        _count: {
          select: {
            users: true,
            events: true,
            communityRequests: true
          }
        }
      }
    });

    const zoneStats = await Promise.all(zones.map(async (zone) => {
      const completedEvents = await prisma.event.count({
        where: {
          zoneId: zone.id,
          status: 'COMPLETED'
        }
      });

      const attendance = await prisma.attendance.count({
        where: {
          event: {
            zoneId: zone.id
          },
          checkedIn: true
        }
      });

      return {
        id: zone.id,
        name: zone.name,
        coordinator: zone.coordinatorId,
        volunteers: zone._count.users,
        events: zone._count.events,
        completedEvents,
        attendance,
        requests: zone._count.communityRequests
      };
    }));

    res.json({ zones: zoneStats });
  } catch (error) {
    console.error('Get zone stats error:', error);
    res.status(500).json({ error: 'Failed to fetch zone statistics' });
  }
};

// Get event statistics
exports.getEventStats = async (req, res) => {
  try {
    const { id } = req.params;

    const event = await prisma.event.findUnique({
      where: { id: parseInt(id) },
      include: {
        zone: true,
        _count: {
          select: {
            registrations: true,
            gallery: true,
            attendances: true
          }
        },
        report: true
      }
    });

    if (!event) {
      return res.status(404).json({ error: 'Event not found' });
    }

    const attended = await prisma.attendance.count({
      where: {
        eventId: event.id,
        checkedIn: true
      }
    });

    res.json({
      event: {
        id: event.id,
        title: event.title,
        date: event.eventDate,
        zone: event.zone
      },
      statistics: {
        registered: event._count.registrations,
        attended,
        attendanceRate: event._count.registrations > 0
          ? ((attended / event._count.registrations) * 100).toFixed(1)
          : 0,
        photosUploaded: event._count.gallery
      },
      report: event.report
    });
  } catch (error) {
    console.error('Get event stats error:', error);
    res.status(500).json({ error: 'Failed to fetch event statistics' });
  }
};
