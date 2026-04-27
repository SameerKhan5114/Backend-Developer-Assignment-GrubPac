const express = require('express');
const contentController = require('../controllers/contentController');
const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');
const upload = require('../middlewares/uploadMiddleware');
const validate = require('../middlewares/validationMiddleware');
const { uploadSchema } = require('../utils/validators');
const router = express.Router();

router.use(authMiddleware);
router.use(roleMiddleware(['teacher']));

router.post('/content', upload.single('file'), validate(uploadSchema), contentController.upload);
router.get('/content/status', contentController.getStatus);

module.exports = router;
