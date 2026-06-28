
const nodemailer = require('nodemailer');

const sendEmail = async (options) => {
    // 1. Create a transporter (the service that will send the email)
    const transporter = nodemailer.createTransport({
        host: process.env.EMAIL_HOST,
        port: process.env.EMAIL_PORT,
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
        },
    });

    // 2. Define the email options
    const mailOptions = {
        from: 'YatraSuraksha Support <support@yatrasuraksha.com>',
        to: options.email,
        subject: options.subject,
        text: options.message,
        // html: "<b>You can add HTML here too</b>"
    };

    // 3. Actually send the email
    const info = await transporter.sendMail(mailOptions);

    console.log('Message sent: %s', info.messageId);
    // Preview URL:
    console.log('Preview URL: %s', nodemailer.getTestMessageUrl(info));
};

module.exports = sendEmail;