const api = require('../lib/api')
const { getCredentials } = require('../lib/auth')

async function profiles(options) {
  const creds = getCredentials()
  if (!creds) {
    console.log('Not logged in. Run: insighta login')
    return
  }

  try {
    const params = {}
    if (options.gender) params.gender = options.gender
    if (options.ageGroup) params.age_group = options.ageGroup
    if (options.country) params.country_id = options.country
    if (options.minAge) params.min_age = options.minAge
    if (options.maxAge) params.max_age = options.maxAge
    if (options.page) params.page = options.page
    if (options.limit) params.limit = options.limit
    if (options.sortBy) params.sort_by = options.sortBy
    if (options.order) params.order = options.order

    const res = await api.get('/api/v1/profiles', { params })
    const { data, pagination } = res.data

    console.log(`\nProfiles (Page ${pagination.page} of ${pagination.total_pages})`)
    console.log(`Total: ${pagination.total} | Showing: ${data.length}\n`)

    data.forEach((p, i) => {
      console.log(`${i + 1}. ${p.name}`)
      console.log(`   Gender: ${p.gender} (${(p.gender_probability * 100).toFixed(0)}%) | Age: ${p.age} (${p.age_group}) | Country: ${p.country_name} (${p.country_id})`)
    })

    if (pagination.has_next) {
      console.log(`\nNext page: insighta profiles --page ${pagination.page + 1}`)
    }

  } catch (err) {
    console.log('Error fetching profiles:', err.response?.data?.message || err.message)
  }
}

module.exports = { profiles }