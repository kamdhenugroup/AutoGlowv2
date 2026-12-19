import type { Access, FieldAccess } from 'payload'

type U = { role?: string | null } | null | undefined

/** Users made before roles existed count as admins, so nobody is locked out. */
export const isAdminUser = (user: U) => !!user && (user.role ?? 'admin') === 'admin'

export const isAdmin: Access = ({ req }) => isAdminUser(req.user as U)
export const isLoggedIn: Access = ({ req }) => !!req.user
export const isAdminOrSelf: Access = ({ req }) => {
  if (isAdminUser(req.user as U)) return true
  return req.user ? { id: { equals: req.user.id } } : false
}
export const adminField: FieldAccess = ({ req }) => isAdminUser(req.user as U)
