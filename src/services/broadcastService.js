const { Content, ContentSchedule, ContentSlot, sequelize } = require('../models');
const { Op } = require('sequelize');

const getLiveBroadcast = async (teacherId, subject = null) => {
  const now = new Date();
  
  // 1. Get all approved content for the teacher that is within the time window
  const contentQuery = {
    where: {
      uploaded_by: teacherId,
      status: 'approved',
      start_time: { [Op.lte]: now },
      end_time: { [Op.gte]: now },
    },
    include: [{
      model: ContentSchedule,
      include: [ContentSlot]
    }]
  };

  if (subject) {
    contentQuery.where.subject = subject;
  }

  const activeContents = await Content.findAll(contentQuery);

  if (activeContents.length === 0) {
    return { message: "No content available" };
  }

  // 2. Group contents by slot (subject)
  const slotsMap = {};
  activeContents.forEach(content => {
    content.ContentSchedules.forEach(schedule => {
      const slotId = schedule.slot_id;
      if (!slotsMap[slotId]) {
        slotsMap[slotId] = {
          subject: schedule.ContentSlot.subject,
          contents: [],
          totalDuration: 0,
        };
      }
      slotsMap[slotId].contents.push({
        id: content.id,
        title: content.title,
        file_url: content.file_url,
        file_type: content.file_type,
        duration: schedule.duration,
        rotation_order: schedule.rotation_order,
      });
      slotsMap[slotId].totalDuration += schedule.duration;
    });
  });

  // 3. Calculate currently active item for each subject using modulo logic
  const results = {};
  const nowInMinutes = Math.floor(now.getTime() / (1000 * 60));
  
  // Baseline: Midnight of current day (UTC-agnostic relative reference)
  // This baseline ensures that all clients see the same content at the same time.
  const startOfDay = new Date(now);
  startOfDay.setHours(0, 0, 0, 0);
  const startOfDayInMinutes = Math.floor(startOfDay.getTime() / (1000 * 60));
  const elapsedMinutes = nowInMinutes - startOfDayInMinutes;

  for (const slotId in slotsMap) {
    const slot = slotsMap[slotId];
    const totalRotationTime = slot.totalDuration;
    
    // Edge case: If for some reason duration is zero, skip to avoid division by zero
    if (totalRotationTime <= 0) {
      results[slot.subject] = { message: "No content with valid duration" };
      continue;
    }

    /**
     * MODULO ROTATION LOGIC:
     * 1. Get total cycle duration (T).
     * 2. Get elapsed time from a fixed baseline (E).
     * 3. Current position in cycle = E % T.
     * 4. Iterate through items and find which one occupies that specific minute.
     * 
     * This approach is "stateless" and "self-correcting". If content is added/removed,
     * the cycle adjusts instantly for all users.
     */
    let remainder = elapsedMinutes % totalRotationTime;
    
    // Sort contents by rotation_order to ensure consistent cycle sequence
    const sortedContents = slot.contents.sort((a, b) => a.rotation_order - b.rotation_order || a.id - b.id);
    
    let activeItem = null;
    for (const item of sortedContents) {
      if (remainder < item.duration) {
        activeItem = item;
        break;
      }
      remainder -= item.duration;
    }

    // Fallback to first item if somehow logic fails (should not happen with valid data)
    results[slot.subject] = activeItem || sortedContents[0];
  }

  return results;
};

module.exports = {
  getLiveBroadcast,
};
