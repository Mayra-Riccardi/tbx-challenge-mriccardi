const HEX_REGEX = /^[0-9a-f]{32}$/i

/**
   * Parses a CSV string and returns an array of validated line objects.
   *
   * Each input line must have exactly 4 columns (file, text, number, hex).
   * The 'file' column is discarded from the output as per the response schema.
   * Invalid lines are silently skipped.
   *
   * @param {string} csvText - Raw CSV content with header and data lines.
   * @returns {Array<{text: string, number: number, hex: string}>} Valid parsed lines.
   */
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

/**
   * Validates and parses a single CSV line.
   *
   * Validation rules:
   *   - Exactly 4 columns separated by commas
   *   - The 'number' column must be a valid numeric value
   *   - The 'hex' column must be 32 hexadecimal characters
   *
   * @param {string} line - A single CSV line (without trailing newline).
   * @returns {{text: string, number: number, hex: string}|null} Parsed object or null if invalid.
   */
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
