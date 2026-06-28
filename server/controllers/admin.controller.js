
const Admin = require('../models/admin.model.js');

// @desc    Login for Admin users
// @route   POST /api/admin/login
exports.adminLogin = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "Please provide an email and password." });
        }

        // Find user in the Admin collection
        const admin = await Admin.findOne({ email: email }).select('+password');

        if (!admin) {
            return res.status(401).json({ message: "Invalid credentials." });
        }

        // Check if password matches
        const isMatch = await admin.matchPassword(password);

        if (!isMatch) {
            return res.status(401).json({ message: "Invalid credentials." });
        }

        // Get token from the model method
        const token = admin.getSignedJwtToken();

        res.status(200).json({
            success: true,
            token,
            admin: {
                id: admin._id,
                email: admin.email,
                fullName: admin.fullName
            }
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Server error during admin login." });
    }
};