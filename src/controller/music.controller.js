const musicModel = require("../models/music.model");
const jwt = require("jsonwebtoken");
const { uploadFile } = require("../services/storage.service");
async function createMusic(req, res) {
  const { title } = req.body;
  const file = req.file;

  const result = await uploadFile(file.buffer.toString("base64"));

  const music = await musicModel.create({
    uri: result.url,
    title,
    artist: req.user.id,
  });

  return res.status(201).json({
    message: "music created successfully",
    music: {
      id: music._id,
      uri: music.uri,
      title: music.title,
      artist: music.artist,
    },
  });
}

async function getAllMusics(req, res) {
  const musics = await musicModel.find().skip(2).limit(3).populate("artist");

  return res.status(200).json({
    message: "Musics fetched successfully ",
    musics,
  });
}
module.exports = { createMusic, getAllMusics };
