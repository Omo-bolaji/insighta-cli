const api = require('../lib/api')
const { getCredentials } = require('../lib/auth')

async function whoami() {
  const creds = getCredentials()
  if (!creds) {
    console.log('Not logged in. Run: insighta login')
    return
  }

  try {
    const res = await api.get('/api/v1/me')
    const user = res.data.data
    console.log('✅ Logged in')
    console.log(`Role:      ${user.role}`)
    console.log(`GitHub ID: ${user.github_id}`)
    console.log(`User ID:   ${user.id}`)
  } catch (err) {
    console.log('Error fetching user info:', err.response?.data?.message || err.message)
  }
}

module.exports = { whoami }