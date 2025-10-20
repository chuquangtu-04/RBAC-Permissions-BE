import { rolesPermissions } from '~/config/rbacConfig'

// Customer hook kiểm tra quyền hạn của user theo role và permission
export const usePermission = (userRole) => {
  const hasPermission = (permission) => {
    const allowedPermission = rolesPermissions[userRole] || []
    return allowedPermission.includes(permission)
  }
  return { hasPermission }
}