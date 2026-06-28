const jwt = require('jsonwebtoken');
const Admin = require('../models/admin.model.js');

exports.protectAdmin = async (req, res, next) => {
    let token;

    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith('Bearer')
    ) {
        try {
            token = req.headers.authorization.split(' ')[1];

            // Verify the token
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // Find the user in the ADMIN collection
            req.user = await Admin.findById(decoded.id).select('-password');

            if (!req.user) {
                 return res.status(401).json({ message: 'Admin not found.' });
            }
            
            // This is an extra check to make sure a tourist token
            // wasn't accidentally used. (Relies on 'type: admin' from step 1)
            if (decoded.type !== 'admin') {
                return res.status(401).json({ message: 'Not an admin token.' });
            }

            next();

        } catch (error) {
            console.error(error);
            return res.status(401).json({ message: 'Not authorized, token failed.' });
        }
    }

    if (!token) {
        return res.status(401).json({ message: 'Not authorized, no token.' });
    }
};