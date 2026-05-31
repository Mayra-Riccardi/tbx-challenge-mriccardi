const filesRepository = require('../repositories/files.repository')
const { parseCSV } = require('../utils/csvParser')

async function getFileList () {
  return filesRepository.listFiles()
}

async function getFilesData () {
  const filenames = await filesRepository.listFiles()

  const results = await Promise.allSettled(
    filenames.map(name => filesRepository.getFile(name))
  )

  return results
    .map((result, index) => {
      const filename = filenames[index]

      if (result.status !== 'fulfilled') {
        console.error(`getFile failed for ${filename}:`, result.reason.message)
        return null
      }

      const lines = parseCSV(result.value)
      return { file: filename, lines }
    })
    .filter(item => item !== null)
}

module.exports = { getFileList, getFilesData }
