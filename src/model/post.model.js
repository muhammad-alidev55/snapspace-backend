const mongoose = require("mongoose")

const postSchema = new mongoose.Schema({
    image: String,
    description: String
})

const postModel = new mongoose.model("post", postSchema)

module.exports = postModel;