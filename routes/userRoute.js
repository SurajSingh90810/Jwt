const express = require("express");
const upload = require("../config/multer");
const {
  userRegister,
  sendMailVerification,
} = require("../controllers/userController");
const {
  registerValidator,
  sendMailVerificationValidator,
} = require("../helpers/validation");
const router = express.Router();

router.post(
  "/register",
  upload.single("image"),
  registerValidator,
  userRegister
);

router.post(
  "/send-mail-verification",
  sendMailVerificationValidator,
  sendMailVerification
);

module.exports = router;
