const { User, Content, ContentSlot, ContentSchedule, sequelize } = require('../models');
const bcrypt = require('bcryptjs');

const seed = async () => {
  try {
    await sequelize.sync({ force: true });
    console.log('Database synced.');

    // Create Principal
    const principalPass = await bcrypt.hash('principal123', 10);
    const principal = await User.create({
      name: 'Dr. Smith',
      email: 'principal@school.com',
      password_hash: principalPass,
      role: 'principal',
    });
    console.log('Principal created.');

    // Create Teacher
    const teacherPass = await bcrypt.hash('teacher123', 10);
    const teacher = await User.create({
      name: 'Mr. Johnson',
      email: 'teacher@school.com',
      password_hash: teacherPass,
      role: 'teacher',
    });
    console.log('Teacher created.');

    // Create Content Slot
    const [slot] = await ContentSlot.findOrCreate({ where: { subject: 'Maths' } });

    // Create Content 1
    const now = new Date();
    const startTime = new Date(now);
    startTime.setHours(0, 0, 0, 0);
    const endTime = new Date(now);
    endTime.setHours(23, 59, 59, 999);

    const content1 = await Content.create({
      title: 'Algebra Basics',
      subject: 'Maths',
      file_url: 'uploads/math1.jpg',
      file_type: 'image/jpeg',
      uploaded_by: teacher.id,
      start_time: startTime,
      end_time: endTime,
      status: 'approved',
      approved_by: principal.id,
      approved_at: now,
    });

    await ContentSchedule.create({
      content_id: content1.id,
      slot_id: slot.id,
      duration: 30, // 30 minutes
      rotation_order: 1,
    });

    // Create Content 2
    const content2 = await Content.create({
      title: 'Geometry Intro',
      subject: 'Maths',
      file_url: 'uploads/math2.jpg',
      file_type: 'image/jpeg',
      uploaded_by: teacher.id,
      start_time: startTime,
      end_time: endTime,
      status: 'approved',
      approved_by: principal.id,
      approved_at: now,
    });

    await ContentSchedule.create({
      content_id: content2.id,
      slot_id: slot.id,
      duration: 30, // 30 minutes
      rotation_order: 2,
    });

    console.log('Seed data created successfully.');
    process.exit(0);
  } catch (error) {
    console.error('Seed failed:', error);
    process.exit(1);
  }
};

seed();
