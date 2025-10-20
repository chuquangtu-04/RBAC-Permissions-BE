// Định nghĩa role của user trong hệ thống
export const roles = {
  CLIENT: 'client',
  MODERATOR: 'moderator',
  ADMIN: 'admin'
}
// Định nghĩa các quyền - Permissions trong hệ thống
export const permissions = {
  VIEW_DASHBOARD: 'view_dashboard',
  VIEW_SUPPORT: 'view_support',
  VIEW_MESSAGES: 'view_messages',
  VIEW_REVENUE: 'view_revenue',
  VIEW_ADMIN_TOOLS: 'view_admin_tools'
  // EDIT_PRODUCT: 'edit_product',
  // DELETE_POST: 'delete_post'
  // ...etc
}
// Kế hợp Roles và Permissions để xác thực định quyền hạn của user
export const rolesPermissions = {
  [roles.CLIENT]: [permissions.VIEW_DASHBOARD, permissions.VIEW_SUPPORT],
  [roles.MODERATOR]: [permissions.VIEW_DASHBOARD, permissions.VIEW_SUPPORT, permissions.VIEW_MESSAGES],
  // [roles.ADMIN]: [
  //   permissions.VIEW_DASHBOARD,
  //   permissions.VIEW_SUPPORT,
  //   permissions.VIEW_MESSAGES,
  //   permissions.VIEW_REVENUE,
  //   permissions.VIEW_SUPPORT
  // ]
  [roles.ADMIN]: Object.values(permissions)

}