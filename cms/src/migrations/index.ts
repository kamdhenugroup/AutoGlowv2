import * as migration_20261215_194341_initial from './20261215_194341_initial'
import * as migration_20261216_061901_roles_and_emails from './20261216_061901_roles_and_emails'
import * as migration_20261216_070000_email_copy from './20261216_070000_email_copy'

export const migrations = [
  {
    up: migration_20261215_194341_initial.up,
    down: migration_20261215_194341_initial.down,
    name: '20261215_194341_initial',
  },
  {
    up: migration_20261216_061901_roles_and_emails.up,
    down: migration_20261216_061901_roles_and_emails.down,
    name: '20261216_061901_roles_and_emails',
  },
  {
    up: migration_20261216_070000_email_copy.up,
    down: migration_20261216_070000_email_copy.down,
    name: '20261216_070000_email_copy',
  },
]
