const broadcastService = require('../services/broadcastService');

const getLive = async (req, res, next) => {
  try {
    const { teacherId } = req.params;
    const { subject } = req.query;
    const result = await broadcastService.getLiveBroadcast(teacherId, subject);
    res.json({
      status: 'success',
      data: result
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getLive,
};
