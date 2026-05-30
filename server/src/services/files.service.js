const filesRepository = require('../repositories/files.repository')

async function getFileList () {
  return filesRepository.listFiles()
}

module.exports = { getFileList }
