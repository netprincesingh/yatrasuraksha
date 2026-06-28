const Tourist = require('../models/tourist.model.js');
const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const sendEmail = require('../services/email.service.js');



// Helper Function to Sign JWT Token
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRE,
    });
};

// Helper Function to Send Token Response
const sendTokenResponse = (tourist, statusCode, res) => {
    const token = generateToken(tourist._id);

    // Options for cookie (optional, but good for web)
    const options = {
        expires: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
        httpOnly: true,
    };
    // if (process.env.NODE_ENV === 'production') options.secure = true;

    res.status(statusCode)
        .cookie('token', token, options) // You can send as cookie
        .json({
            success: true,
            token, // And/or as JSON
            digitalId: tourist.blockchainDigitalId
        });
};


// @desc    Register a new tourist
// @route   POST /api/auth/register
exports.register = async (req, res) => {
    try {
        const { fullName, email, password, mobile, address, passportOrAadhar } = req.body;

        // Mimic Blockchain Digital ID Generation
        const digitalId = `TID-${crypto.randomBytes(6).toString('hex').toUpperCase()}`;

        const newTourist = new Tourist({
            fullName,
            email,
            password, // Password will be hashed by the pre-save hook
            mobile,
            address,
            passportOrAadhar,
            blockchainDigitalId: digitalId
        });

        await newTourist.save();

        // Send token to log them in immediately
        sendTokenResponse(newTourist, 201, res);

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({ message: "User with this email or ID already exists." });
        }
        console.log(error);
        return res.status(500).json({ message: "Server error during registration." });
    }
};




// @desc    Login tourist
// @route   POST /api/auth/login
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        
        if (!email || !password) {
            return res.status(400).json({ message: "Please provide an email and password." });
        }

        
        const tourist = await Tourist.findOne({ email: email }).select('+password');

        if (!tourist) {
            return res.status(401).json({ message: "Invalid credentials." });
        }

        
        const isMatch = await tourist.matchPassword(password);

        if (!isMatch) {
            return res.status(401).json({ message: "Invalid credentials." });
        }

        
        sendTokenResponse(tourist, 200, res);

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Server error during login." });
    }
};






// @desc    generate token for resent passowrd
// @route   POST /api/auth/forgot-password
exports.forgotPassword = async (req, res) => {


    try {
        const { email } = req.body;
        const tourist = await Tourist.findOne({ email: email });

        
        if (!tourist) {
            return res.status(200).json({ message: "If an account exists, a reset email has been sent." });
        }

       
        const resetToken = tourist.getResetPasswordToken();

        await tourist.save({ validateBeforeSave: false });

        
        

        const message = `You are receiving this email because you (or someone else) has requested the reset of a password. Your one time code is: \n\n ${resetToken}`;

        try {
            await sendEmail({
                email: tourist.email,
                subject: 'YatraSuraksha Password Reset',
                message: message
            });

            res.status(200).json({ message: "If an account exists, a reset email has been sent." });

        } catch (err) {
            console.error(err);
            
            tourist.passwordResetToken = undefined;
            tourist.passwordResetExpires = undefined;
            await tourist.save({ validateBeforeSave: false });
            return res.status(500).json({ message: "Email could not be sent." });
        }

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Server error." });
    }
};


// @desc    Reset password
// @route   PUT /api/auth/reset-password/:token
exports.resetPassword = async (req, res) => {
    try {
        // 1. Get hashed token from URL
        const resetPasswordToken = crypto
            .createHash('sha256')
            .update(req.params.token)
            .digest('hex');

        // 2. Find user by hashed token and check expiry
        const tourist = await Tourist.findOne({
            passwordResetToken: resetPasswordToken,
            passwordResetExpires: { $gt: Date.now() } // $gt means "greater than"
        });

        if (!tourist) {
            return res.status(400).json({ message: "Invalid or expired token." });
        }

        // 3. Set new password
        tourist.password = req.body.password;
        tourist.passwordResetToken = undefined;
        tourist.passwordResetExpires = undefined;
        await tourist.save();

        // 4. Send new login token
        sendTokenResponse(tourist, 200, res);

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Server error." });
    }
};