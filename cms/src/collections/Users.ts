import type { CollectionConfig } from 'payload'
import { adminField, isAdmin, isAdminOrSelf, isLoggedIn } from '../access'
import { cmsEmail } from '../email/template'

const CMS = () => (process.env.CMS_URL || 'https://cms.autoglowcare.in').replace(/\/$/, '')
const greeting = (user?: { name?: string | null } | null) =>
  user?.name ? `Hi ${user.name.split(' ')[0]},` : 'Hi,'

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
      expiration: 1000 * 60 * 60 * 24,
      generateEmailSubject: (args) =>
        args?.req?.context?.welcome
          ? "You've been added to AutoGlow CMS"
          : 'Reset your AutoGlow CMS password',
      generateEmailHTML: (args) => {
        const link = `${CMS()}/admin/reset/${args?.token}`
        const user = args?.user as { name?: string | null } | undefined
        return args?.req?.context?.welcome
          ? cmsEmail({
              heading: 'Welcome to AutoGlow CMS',
              paragraphs: [
                greeting(user),
                'You now have access to the content editor for autoglowcare.in. Set your password to sign in; after that you can edit pages, services and articles, and every change goes live within seconds.',
              ],
              button: { label: 'Set your password', href: link },
              note: 'This link works for 24 hours. If it expires, use "Forgot password" on the sign-in page.',
            })
          : cmsEmail({
              heading: 'Reset your password',
              paragraphs: [
                greeting(user),
                'Someone asked to reset the password for your AutoGlow CMS account. Choose a new one below.',
              ],
              button: { label: 'Choose a new password', href: link },
              note: "This link works for 24 hours. If you didn't ask for this, ignore this email; your password stays the same.",
            })
      },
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
