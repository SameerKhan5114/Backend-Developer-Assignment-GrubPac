const sequelize = require('../config/database');
const User = require('./User');
const Content = require('./Content');
const ContentSlot = require('./ContentSlot');
const ContentSchedule = require('./ContentSchedule');

// User - Content associations
User.hasMany(Content, { foreignKey: 'uploaded_by' });
Content.belongsTo(User, { as: 'teacher', foreignKey: 'uploaded_by' });

User.hasMany(Content, { foreignKey: 'approved_by' });
Content.belongsTo(User, { as: 'principal', foreignKey: 'approved_by' });

// Content - ContentSchedule - ContentSlot associations
Content.hasMany(ContentSchedule, { foreignKey: 'content_id' });
ContentSchedule.belongsTo(Content, { foreignKey: 'content_id' });

ContentSlot.hasMany(ContentSchedule, { foreignKey: 'slot_id' });
ContentSchedule.belongsTo(ContentSlot, { foreignKey: 'slot_id' });

module.exports = {
  sequelize,
  User,
  Content,
  ContentSlot,
  ContentSchedule,
};
