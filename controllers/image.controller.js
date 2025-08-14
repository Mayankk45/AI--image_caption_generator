const uploadImage = require("../services/imagekit.service");
const imageModel = require("../models/image.model");
const geneateCaption = require("../services/ai-gemini.service");

async function imageController(req, res) {
    const file = req.file;
    // const uploadedImage = await uploadImage(file);
    // const response = await imageModel.create({
    //     image: uploadedImage.url,
    //     user_id: req.user_id,
    // });

    const base64 = Buffer.from(file.buffer).toString("base64");

    const caption = await geneateCaption(base64);

    res.status(201).json({
        message: "caption generated successfully",
        caption,
    });
}

module.exports = { imageController };
