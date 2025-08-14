const mongoose = require("mongoose");

const imageSchema = mongoose.Schema({
    image: String,
    user_id: String,
});

const imageModel = mongoose.model("image", imageSchema);

module.exports = imageModel;
