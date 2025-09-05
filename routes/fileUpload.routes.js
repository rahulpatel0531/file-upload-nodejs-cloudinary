const express = require('express');
const router = express.Router();
const { fileUpload } = require('../controllers/fileUpload.controller');
const { upload } = require('../middlewares/uploadFile.middleware');


// File upload route
router.post('/file-upload', upload.single('avatar'),  fileUpload);

module.exports = router;