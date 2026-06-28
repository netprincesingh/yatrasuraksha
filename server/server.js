require('dotenv').config(); 
const http = require('http');
const app = require('./app.js');
const connectDB = require('./config/db.js'); 
const cloudinary = require('cloudinary').v2;
const { initializeSocket } = require('./services/socket.service.js');



cloudinary.config({ 
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME, 
  api_key: process.env.CLOUDINARY_API_KEY, 
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});





const server = http.createServer(app);





// Initialize Socket.IO and attach it to the server
const io = initializeSocket(server);



// --- Handle Socket.IO Connections ---
io.on('connection', (socket) => {
    console.log('✅ A dashboard client connected via WebSocket:', socket.id);

    socket.on('disconnect', () => {
        console.log('❌ Dashboard client disconnected:', socket.id);
    });
});




// --- Start the Server ---
const PORT = process.env.PORT || 8000;

connectDB()
    .then(() => {
        server.listen(PORT, () => {
            console.log("");
            console.log("");
            console.log(`Server is running on port: ${PORT}`);
        });
    })
    .catch((err) => {
        console.error("MongoDB connection failed!", err);
        process.exit(1);
    });