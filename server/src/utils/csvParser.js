const HEX_REGEX = /^[0-9a-f]{32}$/i

function parseCSV (csvText) {
  if (!csvText || csvText.trim() === '') {
    return []
  }

  const lines = csvText
    .split(/\r?\n/)
    .map(l => l.trim())
    .filter(l => l !== '')

  if (lines.length === 0) {
    return []
  }

  const header = lines[0].split(',')
  if (header.length !== 4) {
    return []
  }

  const dataLines = lines.slice(1)

  return dataLines
    .map(parseLine)
    .filter(row => row !== null)
}

function parseLine (line) {
  const cols = line.split(',')
  if (cols.length !== 4) return null

  const [, text, numberStr, hex] = cols

  const number = Number(numberStr)
  if (Number.isNaN(number)) return null

  if (!HEX_REGEX.test(hex)) return null

  return { text, number, hex }
}

module.exports = { parseCSV }
