const express = require('express')
const router = express.Router()
const fileController = require('../../controller/file.controller.js')
const auth = require('../../middleware/auth.js')
const { validate } = require('express-validation')

router.route('/').post(auth('getUsers'), fileController.upload)

module.exports = router