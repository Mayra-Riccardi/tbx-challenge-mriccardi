const filesService = require('../services/files.service')

async function getFileList (req, res, next) {
  try {
    const files = await filesService.getFileList()
    res.json({ files })
  } catch (err) {
    next(err)
  }
}

module.exports = { getFileList }
