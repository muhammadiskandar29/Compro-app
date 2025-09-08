const uploadFiles = require("../middleware/upload");
const fs = require("fs");

const db = require('../models')
const Asset = db.asset


const upload = async (req, res) => {
  try {
    await uploadFiles(req, res);

    if (req.files.length <= 0) {
      return res.status(422).send({ message: "Please upload one or more files!" });
    }

    const uploadedFiles = [];
    const assetIds = []; // Initialize an array to store asset_ids
    const currentTime = Date.now(); // Store the current time

    // Move the uploaded files to the public/assets directory and store them in the database
    for (const file of req.files) {
      const originalName = file.originalname;
      const extension = originalName.split(".").pop();
      const uniqueSuffix = currentTime + "-" + Math.round(Math.random() * 1e9);
      const fileName = uniqueSuffix + "." + extension;
      const url = `/resources/${fileName}`;

      // Create and save the asset to the database with the same filename
      const asset = {
        name: fileName, // Store the unique filename
        assets_id: uniqueSuffix, // Use the same timestamp for the database
        url: url,
      };

      assetIds.push(uniqueSuffix); // Store the asset_id in the array

      // Create and save the asset to the database
      Asset.create(asset).then((createdAsset) => {
        uploadedFiles.push(createdAsset.name);
      });

      fs.renameSync(file.path, __basedir + "/resources/" + fileName);
    }

    res.status(200).send({
      assets_id: assetIds.length === 1 ? assetIds[0] : assetIds, // Send the array of asset_ids in the response
    });
  } catch (err) {
    console.log(err);

    if (err.code === "LIMIT_FILE_SIZE") {
      return res.status(500).send({
        message: "One or more files exceed the 2MB file size limit!",
      });
    }

    res.status(500).send({
      message: `Could not upload the files: ${err}`,
    });
  }
};



const getListFiles = (req, res) => {
  const directoryPath = __basedir + "/resources/";

  fs.readdir(directoryPath, function (err, files) {
    if (err) {
      res.status(500).send({
        message: "Unable to scan files!",
      });
    }

    let fileInfos = [];

    files.forEach((file) => {
      fileInfos.push({
        name: file,
        url: req.baseUrl + file,
      });
    });

    res.status(200).send(fileInfos);
  });
};

const download = (req, res) => {
  const fileName = req.params.name;
  const directoryPath = __basedir + "/resources/";

  res.download(directoryPath + fileName, fileName, (err) => {
    if (err) {
      res.status(500).send({
        message: "Could not download the file. " + err,
      });
    }
  });
};


const show = (req, res) => {
  const fileName = req.params.name;
  const directoryPath = __basedir + "/resources/";

  res.sendFile(directoryPath + fileName, fileName, (err) => {
    if (err) {
      res.status(500).send({
        message: "Could not show the file. " + err,
      });
    }
  });
};

const remove = (req, res) => {
  const fileName = req.params.name;
  const directoryPath = __basedir + "/resources/";

  fs.unlink(directoryPath + fileName, (err) => {
    if (err) {
      res.status(500).send({
        message: "Could not delete the file. " + err,
      });
    }

    res.status(200).send({
      message: "File is deleted.",
    });
  });
};

const removeSync = (req, res) => {
  const fileName = req.params.name;
  const directoryPath = __basedir + "/resources/";

  try {
    fs.unlinkSync(directoryPath + fileName);

    res.status(200).send({
      message: "File is deleted.",
    });
  } catch (err) {
    res.status(500).send({
      message: "Could not delete the file. " + err,
    });
  }
};

module.exports = {
  upload,
  getListFiles,
  download,
  remove,
  removeSync,
  show,
};
