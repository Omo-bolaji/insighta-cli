const api = require('../lib/api')
const { getCredentials } = require('../lib/auth')
const fs = require('fs')

async function exportProfiles(options) {
  const creds = getCredentials()
  if (!creds) {
    console.log('Not logged in. Run: insighta login')
    return
  }

  if (creds.role !== 'admin') {
    console.log('Access denied. Only admins can export profiles.')
    return
  }

  try {
    console.log('Exporting profiles...')
    const res = await api.get('/api/v1/profiles/export', {
      responseType: 'text'
    })

    fs.writeFileSync(options.output, res.data)
    console.log(`✅ Exported to ${options.output}`)

  } catch (err) {
    console.log('Error:', err.response?.data?.message || err.message)
  }
}

module.exports = { exportProfiles }