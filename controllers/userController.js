const User = require("../models/userModels");
const bcrypt = require("bcrypt");
const { validationResult, query } = require("express-validator");
const mailer = require("../config/mail");

const userRegister = async (req, res) => {
  try {
    const error = validationResult(req);
    if (!error.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: "Errors",
        errors: error.array(),
      });
    }

    const { name, email, mobile, password, image } = req.body;

    const isExist = await User.findOne({ email });

    if (isExist) {
      return res.status(400).json({
        success: false,
        message: "Email Already Exist",
      });
    }
    const hashPassword = await bcrypt.hash(password, 10);

    const user = new User({
      name,
      email,
      mobile,
      password: hashPassword,
      image: "uploads/" + req.file.filename,
    });

    const userData = await user.save();

    const msg = `
  <p>Hii ${name}, Please <a href="http://localhost:3000/mail-verification?id=${userData._id}">Verify</a> your email.</p>
`;
    mailer.sendEmail(email, "Mail Verified", msg);

    return res.status(200).json({
      success: true,
      message: "Registered Succesfully",
      user: userData,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

const mailVerification = async (req, res) => {
  try {
    if (req.query.id == undefined) {
      return res.render("404");
    }
    const userData = await User.findOne({ _id: req.query.id });

    if (userData) {
      if (userData.isVerified == 1) {
        return res.render("mail-verification", {
          message: "Alredy Mail is Verified!",
        });
      }

      await User.findByIdAndUpdate(
        { _id: req.query.id },
        {
          $set: {
            isVerified: 1,
          },
        }
      );
      return res.render("mail-verification", { message: "Mail is Verified!" });
    } else {
      return res.render("mail-verification", { message: "User Not Found" });
    }
  } catch (error) {
    console.log(error);
    return res.render("404");
  }
};

const sendMailVerification = async (req, res) => {
  try {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: "Errors",
        errors: errors.array(),
      });
    }
    const { email } = req.body;

    const userData = await User.findOne({ email });

    if (!userData) {
      return res.status(400).json({
        success: false,
        message: "Email Not Find",
      });
    }
    if (userData.isVerified == 1) {
      return res.status(400).json({
        success: false,
        message: "Mail is Alredy Verified",
      });
    }

    const msg = `
  <p>Hii ${userData.name}, Please <a href="http://localhost:3000/mail-verification?id=${userData._id}">Verify</a> your email.</p>
`;
    mailer.sendEmail(email, "Mail Verified", msg);

    return res.status(200).json({
      success: true,
      message: "Verification Link Has Been Sent",
      user: userData,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  userRegister,
  mailVerification,
  sendMailVerification,
};
