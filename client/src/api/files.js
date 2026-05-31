export async function getFilesData (fileName) {
  const url = fileName
    ? `/files/data?fileName=${encodeURIComponent(fileName)}`
    : '/files/data'

  const response = await fetch(url)
  return response.json()
}

export async function getFilesList () {
  const response = await fetch('/files/list')
  const data = await response.json()
  return data.files || []
}
