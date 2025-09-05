const { uploadOnCloudinary } = require("../utils/fileUploadOnCloudinary");

const fileUpload = async (req, res) => {
try {
    if (!req.file) {
      return res.status(400).json({ error: "No file provided" });
    }
    const fileData = await uploadOnCloudinary(req.file.path);
    if (!fileData) {
      return res.status(400).json({ error: "File upload failed" });
    }
  
    res.status(200).json({
      success: true,
      message: "File uploaded successfully",
      data: fileData,
    });
} catch (error) {
  console.log("Error in file upload:", error)
  res.status(500).json({
    success:false,
    message: "Error in file upload",
    error: error.message
  })
}
};

module.exports = {
  fileUpload,
};
