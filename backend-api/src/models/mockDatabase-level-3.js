/**
 * Mock nhanh thông tin user thay vì phải tạo Database rồi query.
 * Nếu muốn học kỹ và chuẩn chỉnh đầy đủ hơn thì xem Playlist này nhé:
 * https://www.youtube.com/playlist?list=PLPt6tw4Zpj-RIMyUPYxhLBVCpaBs94D73V
 */

/**
 * Level 3: Group Roles & Hierarchical RBAC
 * Group Roles: Một user có thể có nhiều vai trò (roles).
 * Hierarchical RBAC: Vai trò có thể kế thừa lại từ vai trò khác.
 * CRUD (Create, Read, Update, Delete)
 */

export const MOCK_ROLES_LEVEL_3 = [
  {
    _id: 'role-client-sample-id-12345678',
    name: 'client',
    permissions: [
      'create_support',
      'read_support',
      'update_support',
      'delete_support'
    ],
    inherits: [] // Client không kế thừa permission từ role nào cả
  },
  {
    _id: 'role-moderator-sample-id-12345678',
    name: 'moderator',
    permissions: [
      //messages
      'create_messages',
      'read_messages',
      'update_messages',
      'delete_messages'
    ],
    inherits: ['client'] // moderator kế thừa lại permission từ client
  },
  {
    _id: 'role-admin-sample-id-12345678',
    name: 'admin',
    permissions: [
      //admin-tools
      'create_admin_tools',
      'read_admin_tools',
      'update_admin_tools',
      'delete_admin_tools'
    ],
    inherits: ['client', 'moderator'] // admin-tools kế thừ lại permission thừ client và moderator
  }
]

export const MOCK_DATABASE_LEVEL_3 = {
  ID: 'trungquandev-sample-id-12345678',
  EMAIL: 'orangematernity@gmail.com',
  PASSWORD: 'trungquandev@123',
  // User lúc này có thể có nhiều roles, lưu ý nếu bạn muốn dùng cách level-3 này ở phía UI thì phần FE
  // ở bộ RBAC Front-end trước cũng phải cập nhật lại cho chuẩn nhé, vì ở bộ trước thì FE đang xử lý theo
  // cấu trúc mỗi user có một role.

  // ROLES: ['client']
  // ROLES: ['moderator']
  // ROLES: ['admin']
  ROLES: ['client', 'moderator', 'admin']
}
