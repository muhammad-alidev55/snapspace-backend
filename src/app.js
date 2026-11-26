require("dotenv").config()
const express = require("express");
const cors = require("cors");
const postModel = require("./model/post.model");
const app = express();
const multer = require("multer");
const uploadFile = require("./services/storage.service");


app.use(express.json());
app.use(cors({
    origin: "http://localhost:5173"
}));

const upload = multer({ storage: multer.memoryStorage() });

app.post("/Create-post", upload.single("image"), async (req, res) => {
  const result = await uploadFile(req.file.buffer);
  await postModel.create({
    image: result.url,
    description: req.body.description,
  });

  res.status(201).json({
    message: "Post Create successfully",
  });
});

app.get("/posts", async (req, res) => {
  const allPost = await postModel.find();

  res.status(200).json({
    message: "Fetached all posts",
    post: allPost,
  });
});

module.exports = app;
