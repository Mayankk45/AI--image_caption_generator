var ImageKit = require("imagekit");

var imagekit = new ImageKit({
    publicKey: process.env.PUBLIC_KEY,
    privateKey: process.env.PRIVATE_KEY,
    urlEndpoint: process.env.URL_ENDPOINT,
});

async function uploadImage(file) {
    try {
        const uploadedImage = await imagekit.upload({
            file: file.buffer,
            fileName: Date.now(),
            folder: "image_caption_generator",
        });

        return uploadedImage;
    } catch (error) {
        console.error("Image upload failed:", error.message);
        throw error;
    }
}

module.exports = uploadImage;
