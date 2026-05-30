const axios = require('axios')
const config = require('../config')

const { BASE_URL, API_KEY, TIMEOUT } = config.EXTERNAL_API
const headers = { authorization: `Bearer ${API_KEY}` }

async function listFiles () {
  const { data } = await axios.get(`${BASE_URL}/secret/files`, {
    headers,
    timeout: TIMEOUT
  })
  return data.files || []
}

async function getFile (name) {
  const { data } = await axios.get(`${BASE_URL}/secret/file/${encodeURIComponent(name)}`, {
    headers,
    timeout: TIMEOUT
  })
  return data
}

module.exports = { listFiles, getFile }
