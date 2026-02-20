const multer = require('multer');
const path = require('path');

// Multer config
module.exports = multer({
  storage: multer.diskStorage({}),
  limits: { fileSize: 50 * 1024 * 1024 }, // 50MB max size
  fileFilter: (req, file, cb) => {
    let ext = path.extname(file.originalname).toLowerCase();
    if (ext !== '.glb' && ext !== '.usdz') {
      cb(new Error('File type is not supported. Only .glb and .usdz are allowed.'), false);
      return;
    }
    cb(null, true);
  },
});
