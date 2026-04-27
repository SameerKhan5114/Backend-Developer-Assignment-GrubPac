const { Content, ContentSlot, ContentSchedule, sequelize } = require('../models');

const uploadContent = async (contentData, file, userId) => {
  const transaction = await sequelize.transaction();
  try {
    const { title, description, subject, start_time, end_time, duration } = contentData;

    // Create or find the slot for the subject
    const [slot] = await ContentSlot.findOrCreate({
      where: { subject },
      transaction,
    });

    // Create the content record
    const content = await Content.create({
      title,
      description,
      subject,
      file_url: file.path,
      file_type: file.mimetype,
      file_size: file.size,
      uploaded_by: userId,
      start_time: new Date(start_time),
      end_time: new Date(end_time),
      status: 'uploaded',
    }, { transaction });

    // Create the schedule record
    await ContentSchedule.create({
      content_id: content.id,
      slot_id: slot.id,
      duration: parseInt(duration),
      rotation_order: 0, // Could be determined by existing count in slot
    }, { transaction });

    await transaction.commit();
    return content;
  } catch (error) {
    await transaction.rollback();
    throw error;
  }
};

const getPendingContent = async (query = {}) => {
  const { page = 1, limit = 10 } = query;
  const offset = (page - 1) * limit;

  return await Content.findAndCountAll({
    where: { status: 'uploaded' },
    include: ['teacher'],
    limit: parseInt(limit),
    offset: parseInt(offset),
    order: [['created_at', 'DESC']],
  });
};

const getContentList = async (query = {}) => {
  const { subject, teacherId, status, page = 1, limit = 10 } = query;
  const offset = (page - 1) * limit;
  const where = {};

  if (subject) where.subject = subject;
  if (teacherId) where.uploaded_by = teacherId;
  if (status) where.status = status;

  return await Content.findAndCountAll({
    where,
    include: ['teacher'],
    limit: parseInt(limit),
    offset: parseInt(offset),
    order: [['created_at', 'DESC']],
  });
};

const approveContent = async (contentId, principalId) => {
  const content = await Content.findByPk(contentId);
  if (!content) throw new Error('Content not found');

  content.status = 'approved';
  content.approved_by = principalId;
  content.approved_at = new Date();
  await content.save();

  return content;
};

const rejectContent = async (contentId, reason, principalId) => {
  const content = await Content.findByPk(contentId);
  if (!content) throw new Error('Content not found');

  content.status = 'rejected';
  content.rejection_reason = reason;
  content.approved_by = principalId;
  content.approved_at = new Date();
  await content.save();

  return content;
};

const getTeacherContentStatus = async (teacherId, query = {}) => {
  const { page = 1, limit = 10 } = query;
  const offset = (page - 1) * limit;

  return await Content.findAndCountAll({
    where: { uploaded_by: teacherId },
    limit: parseInt(limit),
    offset: parseInt(offset),
    order: [['created_at', 'DESC']],
  });
};

module.exports = {
  uploadContent,
  getPendingContent,
  getContentList,
  approveContent,
  rejectContent,
  getTeacherContentStatus,
};
