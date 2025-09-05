
require('dotenv').config();
const express = require('express');
const fileRoutes = require('./routes/fileUpload.routes')
const app = express();
const port = process.env.PORT || 3000;

// Middleware for parsing JSON and urlencoded data
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/api', fileRoutes);

// Basic route
app.get('/', (req, res) => {
    res.send('Welcome to the File Upload Server');
});



// Start server
app.listen(port, () => {
    console.log(`Server is running on port: http://localhost:${port}`);
});