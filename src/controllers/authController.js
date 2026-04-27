const authService = require('../services/authService');

const AppError = require('../utils/AppError');

const register = async (req, res, next) => {
  try {
    const user = await authService.register(req.body);
    res.status(201).json({
      status: 'success',
      data: user
    });
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const result = await authService.login(email, password);
    res.json({
      status: 'success',
      token: result.token,
      user: result.user
    });
  } catch (error) {
    next(new AppError(error.message, 401));
  }
};

module.exports = {
  register,
  login,
};
