const express = require('express');
const contentController = require('../controllers/contentController');
const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');
const validate = require('../middlewares/validationMiddleware');
const { rejectSchema } = require('../utils/validators');
const router = express.Router();

router.use(authMiddleware);
router.use(roleMiddleware(['principal']));

router.get('/content/pending', contentController.getPending);
router.get('/content', contentController.getAll);
router.post('/content/:id/approve', contentController.approve);
router.post('/content/:id/reject', validate(rejectSchema), contentController.reject);

module.exports = router;
