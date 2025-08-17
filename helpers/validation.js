const { check } = require("express-validator");

exports.registerValidator = [
  check("name", "Name is required").not().isEmpty(),
  check("email", "Email is required").isEmail().normalizeEmail({
    gmail_remove_dots: true,
  }),

  check("mobile", "Mobile No. should be contains 10 digits").isLength({
    min: 10,
    max: 10,
  }),
  check(
    "password",
    "Password must be greater than 6 characters, and contains at least one Uppercase letter, one Lowercase letter, and one number, and one special caharacter"
  ).isStrongPassword({
    minLength: 6,
    minUppercase: 1,
    minLowercase: 1,
    minNumbers: 1,
  }),
  check("image")
    .custom((value, { req }) => {
      if (
        req.file.mimetype === "image/jpeg" ||
        req.file.mimetype === "image/png"
      ) {
        return true;
      } else {
        return false;
      }
    })
    .withMessage("Please upload an image JPEG and PNG"),
];

exports.sendMailVerificationValidator = [
  check("email", "Email is required").isEmail().normalizeEmail({
    gmail_remove_dots: true,
  }),
];
