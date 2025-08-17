const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  port: 287,
  secure: false,
  auth: {
    user: "singhsuraj90810@gmail.com",
    pass: "mfaktlgdgkqblclx",
  },
});

const sendEmail = async (email, subject, content) => {
  try {
    transporter.sendMail({
      from: "singhsuraj90810@gmail.com",
      to: email,
      subject: subject,
      html: content,
    });
  } catch (error) {
    console.log(error);
  }
};

module.exports = { sendEmail };
