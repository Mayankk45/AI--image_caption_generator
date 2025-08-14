const express = require("express");
const { imageController } = require("../controllers/image.controller");
const { authanticateUser } = require("../middlewares/auth.middleware");
const multer = require("multer");

const upload = multer({ storage: multer.memoryStorage() });
const router = express.Router();

router.post(
    "/image",
    upload.single("image"),
    authanticateUser,
    imageController
);

module.exports = router;
