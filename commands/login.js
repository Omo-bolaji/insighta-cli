const http = require('http')
const { exec } = require('child_process')
const { saveCredentials, getConfigPath } = require('../lib/auth')

const BACKEND_URL = process.env.INSIGHTA_API_URL || 'https://your-backend.onrender.com'

async function login() {
  console.log('Opening GitHub login in your browser...')

  // Start a local server to catch the token
  const server = http.createServer(async (req, res) => {
    const url = new URL(req.url, 'http://localhost:9876')

    if (url.pathname === '/callback') {
      const access_token = url.searchParams.get('access_token')
      const refresh_token = url.searchParams.get('refresh_token')
      const role = url.searchParams.get('role')

      if (access_token && refresh_token) {
        saveCredentials(access_token, refresh_token, role)
        res.writeHead(200, { 'Content-Type': 'text/html' })
        res.end('<h2>Login successful! You can close this tab and return to your terminal.</h2>')
        console.log(`\n✅ Logged in successfully!`)
        console.log(`Role: ${role}`)
        console.log(`Credentials saved to: ${getConfigPath()}`)
        server.close()
      } else {
        res.writeHead(400)
        res.end('Login failed')
        server.close()
      }
    }
  })

  server.listen(9876, () => {
    const authUrl = `${BACKEND_URL}/auth/github?source=cli&redirect_uri=http://localhost:9876/callback`
    // Open browser
    const start = process.platform === 'darwin' ? 'open' :
      process.platform === 'win32' ? 'start' : 'xdg-open'
    exec(`${start} "${authUrl}"`)
  })
}

module.exports = { login }