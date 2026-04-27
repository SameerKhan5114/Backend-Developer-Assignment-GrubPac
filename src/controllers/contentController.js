const contentService = require('../services/contentService');

const AppError = require('../utils/AppError');

const upload = async (req, res, next) => {
  try {
    if (!req.file) {
      return next(new AppError('No file uploaded', 400));
    }
    const content = await contentService.uploadContent(req.body, req.file, req.user.id);
    res.status(201).json({
      status: 'success',
      data: content
    });
  } catch (error) {
    next(error);
  }
};

const getPending = async (req, res, next) => {
  try {
    const content = await contentService.getPendingContent(req.query);
    res.json({
      status: 'success',
      results: content.rows.length,
      total: content.count,
      data: content.rows
    });
  } catch (error) {
    next(error);
  }
};

const getAll = async (req, res, next) => {
  try {
    const content = await contentService.getContentList(req.query);
    res.json({
      status: 'success',
      results: content.rows.length,
      total: content.count,
      data: content.rows
    });
  } catch (error) {
    next(error);
  }
};

const approve = async (req, res, next) => {
  try {
    const content = await contentService.approveContent(req.params.id, req.user.id);
    res.json({
      status: 'success',
      data: content
    });
  } catch (error) {
    next(error);
  }
};

const reject = async (req, res, next) => {
  try {
    const { reason } = req.body;
    const content = await contentService.rejectContent(req.params.id, reason, req.user.id);
    res.json({
      status: 'success',
      data: content
    });
  } catch (error) {
    next(error);
  }
};

const getStatus = async (req, res, next) => {
  try {
    const content = await contentService.getTeacherContentStatus(req.user.id, req.query);
    res.json({
      status: 'success',
      results: content.rows.length,
      total: content.count,
      data: content.rows
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  upload,
  getPending,
  getAll,
  approve,
  reject,
  getStatus,
};
