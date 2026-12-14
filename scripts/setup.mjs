import { constants, copyFileSync } from 'node:fs'

try {
  copyFileSync('.env.example', '.env', constants.COPYFILE_EXCL)
  console.log('Created .env from .env.example.')
} catch (error) {
  if (error.code !== 'EEXIST') throw error
  console.log('Using your existing .env.')
}
