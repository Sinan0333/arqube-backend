const ArModel = require('../models/ArModel');
const cloudinary = require('../config/cloudinary');
const { generateQrCodeConfig } = require('../utils/generateQrCode');
const { v4: uuidv4 } = require('uuid');
const fs = require('fs');

// @desc    Create a new AR model
// @route   POST /api/models
// @access  Private
const createModel = async (req, res, next) => {
  try {
    const { title, description } = req.body;

    if (!req.files || !req.files.glb || !req.files.usdz) {
      res.status(400);
      throw new Error('Please upload both GLB and USDZ files');
    }

    if (!title) {
        res.status(400);
        throw new Error('Please provide a title');
    }

    // Upload files to Cloudinary
    const glbUpload = await cloudinary.uploader.upload(req.files.glb[0].path, {
      resource_type: 'raw',
      folder: 'arqube/models/glb',
    });

    const usdzUpload = await cloudinary.uploader.upload(req.files.usdz[0].path, {
      resource_type: 'raw',
      folder: 'arqube/models/usdz',
    });

    // Cleanup local files after upload (multer handles temp storage)
    if (req.files.glb[0].path) fs.unlinkSync(req.files.glb[0].path);
    if (req.files.usdz[0].path) fs.unlinkSync(req.files.usdz[0].path);

    // Generate unique slug
    const publicSlug = uuidv4();

    // Generate QR Code URL pointing to public frontend route
    const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:3000';
    const arUrl = `${frontendUrl}/ar/${publicSlug}`;
    
    // Generate QR Code and upload to cloudinary
    const qrCodeUrl = await generateQrCodeConfig(arUrl);

    const arModel = await ArModel.create({
      title,
      description,
      glbUrl: glbUpload.secure_url,
      usdzUrl: usdzUpload.secure_url,
      qrCodeUrl,
      publicSlug,
      userId: req.user.id,
    });

    res.status(201).json(arModel);
  } catch (error) {
    next(error);
  }
};

// @desc    Get logged in user's models
// @route   GET /api/models
// @access  Private
const getMyModels = async (req, res, next) => {
  try {
    const models = await ArModel.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.status(200).json(models);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a model
// @route   DELETE /api/models/:id
// @access  Private
const deleteModel = async (req, res, next) => {
  try {
    const model = await ArModel.findById(req.params.id);

    if (!model) {
      res.status(404);
      throw new Error('Model not found');
    }

    // Check for user
    if (model.userId.toString() !== req.user.id) {
      res.status(401);
      throw new Error('User not authorized');
    }

    await model.deleteOne();

    res.status(200).json({ id: req.params.id });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createModel,
  getMyModels,
  deleteModel,
};
