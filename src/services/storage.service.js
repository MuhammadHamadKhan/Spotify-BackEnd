const imageKit = require("@imagekit/nodejs");

const imageKitClient = new imageKit({
  privatekey: process.env.IMAGEKIT_PRIVATE_KEY,
});

async function uploadFile(file) {
  const result = await imageKitClient.files.upload({
    file,
    fileName: "music" + Date.now(),
    folder: "backend/music",
  });

  return result;
}
module.exports = { uploadFile };
