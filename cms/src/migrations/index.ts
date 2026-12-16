import * as migration_20261215_194341_initial from './20261215_194341_initial'
import * as migration_20261216_061901_roles_and_emails from './20261216_061901_roles_and_emails'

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
]
