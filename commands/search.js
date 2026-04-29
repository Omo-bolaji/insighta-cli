const api = require('../lib/api')
const { getCredentials } = require('../lib/auth')

async function search(query, options) {
  const creds = getCredentials()
  if (!creds) {
    console.log('Not logged in. Run: insighta login')
    return
  }

  try {
    const res = await api.get('/api/v1/profiles/search', {
      params: { q: query, page: options.page, limit: options.limit }
    })

    const { data, pagination } = res.data

    console.log(`\nSearch results for: "${query}"`)
    console.log(`Total: ${pagination.total} | Page ${pagination.page} of ${pagination.total_pages}\n`)

    if (data.length === 0) {
      console.log('No profiles found.')
      return
    }

    data.forEach((p, i) => {
      console.log(`${i + 1}. ${p.name}`)
      console.log(`   Gender: ${p.gender} | Age: ${p.age} (${p.age_group}) | Country: ${p.country_name}`)
    })

  } catch (err) {
    console.log('Error:', err.response?.data?.message || err.message)
  }
}

module.exports = { search }