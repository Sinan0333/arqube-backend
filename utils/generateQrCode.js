const QRCode = require('qrcode');
const cloudinary = require('../config/cloudinary');

const generateQrCodeConfig = async (url) => {
  try {
    // Generate QR code as Data URI
    const qrDataUrl = await QRCode.toDataURL(url, {
      errorCorrectionLevel: 'H',
      margin: 1,
      width: 300,
    });

    // Upload Data URI to Cloudinary
    const uploadResponse = await cloudinary.uploader.upload(qrDataUrl, {
      folder: 'arqube/qrcodes',
    });

    return uploadResponse.secure_url;
  } catch (error) {
    console.error('Error generating/uploading QR code:', error);
    throw new Error('Failed to generate or upload QR code');
  }
};

module.exports = { generateQrCodeConfig };
