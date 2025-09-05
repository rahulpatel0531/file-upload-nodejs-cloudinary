const multer = require("multer");
const path = require("path");

// 1. Create the storage configuration
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        // Make sure this directory exists
        cb(null, "public/temp")  // Remove the ./ prefix
    },
    filename: function (req, file, cb) {
        // Add more uniqueness to filename
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
        cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname))
    }
})

// 2. Configure multer with proper options
const fileUpload = multer({ 
    storage,
    limits: { fileSize: 1024 * 1024 * 5 }, // 5MB limit
    fileFilter: function (req, file, cb) {
        const allowedFileTypes = /jpeg|jpg|png|gif/;
        const extname = allowedFileTypes.test(path.extname(file.originalname).toLowerCase());
        const mimetype = allowedFileTypes.test(file.mimetype);

        if (extname && mimetype) {
            return cb(null, true);
        }
        cb(new Error('Only image files are allowed!'));
    }
});

// 3. Export properly
module.exports = { upload: fileUpload }