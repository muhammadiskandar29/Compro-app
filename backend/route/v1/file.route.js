const express = require('express')
const router = express.Router()
const fileController = require('../../controller/file.controller.js')
const auth = require('../../middleware/auth.js')
const { validate } = require('express-validation')

router.route('/').get(auth('manageUsers'), fileController.getListFiles)

router
  .route('/:name')
  .get(fileController.show)
  .delete(auth('manageUsers'), fileController.remove)

module.exports = router