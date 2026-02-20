const mongoose = require('mongoose');

const arModelSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please add a title'],
    },
    description: {
      type: String,
    },
    glbUrl: {
      type: String,
      required: [true, 'Please provide a GLB file URL'],
    },
    usdzUrl: {
      type: String,
      required: [true, 'Please provide a USDZ file URL'],
    },
    qrCodeUrl: {
      type: String,
    },
    publicSlug: {
      type: String,
      required: true,
      unique: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('ArModel', arModelSchema);
