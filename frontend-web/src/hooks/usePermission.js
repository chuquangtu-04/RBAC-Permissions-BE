import { rolesPermissions } from '~/config/rbacConfig'

// Customer hook kiểm tra quyền hạn của user theo role và permission
export const usePermission = (userRole) => {
  const hasPermission = (permission) => {
    const allowedPermission = rolesPermissions[userRole] || []
    return allowedPermission.includes(permission)
  }
  return { hasPermission }
}

// Customer hook kiểm tra quyền hạn của user theo role và permission
export const usePermission2 = (userRoles) => {
  let fullPermission = new Set([])
  for (const userRole of userRoles || []) {
    const permissionOfRole = rolesPermissions[userRole]
    if (Array.isArray(permissionOfRole)) {
      permissionOfRole.forEach(i => fullPermission.add(i))
    }
  }
  const hasPermission = (permission) => {
    const allowedPermission = Array.from(fullPermission) || []
    return allowedPermission.includes(permission)
  }
  return { hasPermission }
}