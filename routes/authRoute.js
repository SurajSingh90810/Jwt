// Router code (correct)
const express = require("express");
const { mailVerification } = require("../controllers/userController");

const router = express.Router();

router.get("/mail-verification", mailVerification);

module.exports = router;
