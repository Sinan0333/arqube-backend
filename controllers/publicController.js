const ArModel = require('../models/ArModel');

// @desc    Get model by public slug
// @route   GET /api/public/ar/:slug
// @access  Public
const getModelBySlug = async (req, res, next) => {
  try {
    const slug = req.params.slug;

    const model = await ArModel.findOne({ publicSlug: slug });

    if (!model) {
      res.status(404);
      throw new Error('Model not found');
    }

    res.status(200).json({
      title: model.title,
      glbUrl: model.glbUrl,
      usdzUrl: model.usdzUrl,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getModelBySlug,
};
