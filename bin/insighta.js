#!/usr/bin/env node

const { program } = require('commander')
const { login } = require('../commands/login')
const { profiles } = require('../commands/profiles')
const { search } = require('../commands/search')
const { exportProfiles } = require('../commands/export')
const { whoami } = require('../commands/whoami')

program
  .name('insighta')
  .description('Insighta Labs+ CLI')
  .version('1.0.0')

program
  .command('login')
  .description('Login with GitHub OAuth')
  .action(login)

program
  .command('profiles')
  .description('List profiles')
  .option('-g, --gender <gender>', 'Filter by gender')
  .option('-a, --age-group <ageGroup>', 'Filter by age group')
  .option('-c, --country <country>', 'Filter by country code')
  .option('--min-age <minAge>', 'Minimum age')
  .option('--max-age <maxAge>', 'Maximum age')
  .option('--page <page>', 'Page number', '1')
  .option('--limit <limit>', 'Results per page', '10')
  .option('--sort-by <sortBy>', 'Sort by field')
  .option('--order <order>', 'Sort order (asc/desc)', 'desc')
  .action(profiles)

program
  .command('search')
  .description('Natural language search')
  .argument('<query>', 'Search query e.g. "young males from nigeria"')
  .option('--page <page>', 'Page number', '1')
  .option('--limit <limit>', 'Results per page', '10')
  .action(search)

program
  .command('export')
  .description('Export all profiles as CSV (admin only)')
  .option('-o, --output <file>', 'Output file path', 'profiles.csv')
  .action(exportProfiles)

program
  .command('whoami')
  .description('Show current logged in user')
  .action(whoami)

program.parse()