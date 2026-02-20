const express = require('express');
const router = express.Router();
const upload = require('../middlewares/uploadMiddleware');
const { protect } = require('../middlewares/authMiddleware');
const {
  createModel,
  getMyModels,
  deleteModel,
} = require('../controllers/modelController');

router.route('/')
  .post(
    protect,
    upload.fields([
      { name: 'glb', maxCount: 1 },
      { name: 'usdz', maxCount: 1 },
    ]),
    createModel
  )
  .get(protect, getMyModels);

router.route('/:id').delete(protect, deleteModel);

module.exports = router;
