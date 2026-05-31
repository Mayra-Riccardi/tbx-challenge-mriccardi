export async function getFilesData (fileName) {
  const url = fileName
    ? `/files/data?fileName=${encodeURIComponent(fileName)}`
    : '/files/data'

  const response = await fetch(url)
  return response.json()
}
