const fs = require('fs')
const path = require('path')
const os = require('os')

const credDir = path.join(os.homedir(), '.insighta')
const credFile = path.join(credDir, 'credentials.json')

function saveCredentials(accessToken, refreshToken, role) {
  if (!fs.existsSync(credDir)) fs.mkdirSync(credDir, { recursive: true })
  fs.writeFileSync(credFile, JSON.stringify({ access_token: accessToken, refresh_token: refreshToken, role }, null, 2))
}

function getCredentials() {
  if (!fs.existsSync(credFile)) return null
  try {
    return JSON.parse(fs.readFileSync(credFile, 'utf8'))
  } catch {
    return null
  }
}

function clearCredentials() {
  if (fs.existsSync(credFile)) fs.unlinkSync(credFile)
}

function getConfigPath() {
  return credFile
}

module.exports = { saveCredentials, getCredentials, clearCredentials, getConfigPath }