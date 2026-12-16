import type { CollectionConfig } from 'payload'
import { adminField, isAdmin, isAdminOrSelf, isLoggedIn } from '../access'

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Editor', plural: 'Editors' },
  admin: {
    useAsTitle: 'email',
    group: 'Settings',
    defaultColumns: ['name', 'email', 'role'],
    description:
      'People who can sign in. Admins manage people and site settings; editors manage pages and content.',
  },
  access: {
    read: isLoggedIn,
    create: isAdmin,
    update: isAdminOrSelf,
    delete: isAdmin,
  },
  auth: {
    maxLoginAttempts: 5,
    lockTime: 15 * 60 * 1000,
    tokenExpiration: 60 * 60 * 8,
    forgotPassword: {
      generateEmailSubject: () => 'Reset your AutoGlow CMS password',
    },
  },
  fields: [
    { name: 'name', type: 'text' },
    {
      name: 'role',
      type: 'select',
      required: true,
      defaultValue: 'editor',
      saveToJWT: true,
      options: [
        { label: 'Admin', value: 'admin' },
        { label: 'Editor', value: 'editor' },
      ],
      access: { create: adminField, update: adminField },
      admin: {
        position: 'sidebar',
        description:
          'Editors can change pages, services, articles and images, but not people or site settings.',
      },
    },
  ],
}
