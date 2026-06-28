const { Server } = require("socket.io");

// This variable will hold the single instance of our Socket.IO server.
// It is declared outside the functions to be accessible within the module's scope.
let io = null;

/**
 * Initializes the Socket.IO server. This function should only be called once,
 * in your main server.js file.
 * @param {http.Server} server - The Node.js HTTP server instance.
 * @returns The io instance.
 */
const initializeSocket = (server) => {
    // Create a new Socket.IO server instance and attach it to the HTTP server
    io = new Server(server, {
        // CORS (Cross-Origin Resource Sharing) configuration
        // This is crucial for allowing your frontend application (on a different URL)
        // to connect to this WebSocket server.
        cors: {
            origin: process.env.CORS_ORIGIN || "*", // Use a specific origin in production
            methods: ["GET", "POST"]
        }
    });
    return io;
};

/**
 * Returns the initialized Socket.IO server instance.
 * Throws an error if the server has not been initialized yet.
 * @returns The io instance.
 */
const getIo = () => {
    if (!io) {
        throw new Error("Socket.io has not been initialized! Call initializeSocket first.");
    }
    return io;
};

// Export the functions to be used in other parts of the application
module.exports = { initializeSocket, getIo };