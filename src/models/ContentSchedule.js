const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const ContentSchedule = sequelize.define('ContentSchedule', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  content_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  slot_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  rotation_order: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
  duration: {
    type: DataTypes.INTEGER,
    allowNull: false,
    comment: 'Duration in minutes',
  },
}, {
  indexes: [
    { fields: ['content_id'] },
    { fields: ['slot_id'] },
    { fields: ['rotation_order'] }
  ]
});

module.exports = ContentSchedule;
