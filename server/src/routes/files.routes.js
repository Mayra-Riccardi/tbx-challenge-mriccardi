const express = require('express')
const filesController = require('../controllers/files.controller')

const router = express.Router()

router.get('/list', filesController.getFileList)
router.get('/data', filesController.getFilesData)

module.exports = router
