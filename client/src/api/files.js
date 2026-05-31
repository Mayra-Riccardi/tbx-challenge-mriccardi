async function parseErrorMessage (response, fallback) {
  try {
    const body = await response.json()
    return body.error || fallback
  } catch {
    return fallback
  }
}

export async function getFilesData (fileName) {
  const url = fileName
    ? `/files/data?fileName=${encodeURIComponent(fileName)}`
    : '/files/data'

  const response = await fetch(url)
  if (!response.ok) {
    const message = await parseErrorMessage(
      response,
      `Failed to fetch files data (HTTP ${response.status})`
    )
    throw new Error(message)
  }
  return response.json()
}

export async function getFilesList () {
  const response = await fetch('/files/list')
  if (!response.ok) {
    const message = await parseErrorMessage(
      response,
      `Failed to fetch files list (HTTP ${response.status})`
    )
    throw new Error(message)
  }
  const data = await response.json()
  return data.files || []
}
