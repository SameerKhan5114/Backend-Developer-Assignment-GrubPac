const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const ContentSlot = sequelize.define('ContentSlot', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  subject: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
});

module.exports = ContentSlot;
