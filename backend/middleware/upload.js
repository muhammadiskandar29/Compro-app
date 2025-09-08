const util = require("util");
const multer = require("multer");
const maxSize = 2 * 1024 * 1024;

const db = require('../models')
const Asset = db.asset

let storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, __basedir + "/resources/");
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    const originalName = file.originalname;
    const extension = originalName.split(".").pop();
    const fileName = uniqueSuffix + "." + extension;
    cb(null, fileName);
  },
});

// Use multer.array() instead of multer.single() to allow multiple files
let uploadFiles = multer({
  storage: storage,
  limits: { fileSize: maxSize },
}).array("files", 10); // You can specify the maximum number of files (e.g., 10)

let uploadFilesMiddleware = util.promisify(uploadFiles);
module.exports = uploadFilesMiddleware;
