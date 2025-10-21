/**
 * Mock nhanh thông tin user thay vì phải tạo Database rồi query.
 * Nếu muốn học kỹ và chuẩn chỉnh đầy đủ hơn thì xem Playlist này nhé:
 * https://www.youtube.com/playlist?list=PLPt6tw4Zpj-RIMyUPYxhLBVCpaBs94D73V
 */

/**
 * Level 2: Vẫn là một user chỉ được gắn với một vai trò (role) duy nhất, nhưng mỗi role có thể có nhiều quyền hạn (permissions) khác nhau được chia nhỏ ra.
 * CRUD (Create, Read, Update, Delete)
 */
export const MOCK_ROLES_LEVEL_2 = [
  {
    _id: 'role-client-sample-id-12345678',
    name: 'Client',
    permissions: [
      'create_support',
      'read_support',
      'update_support',
      'delete_support'
    ]
  },
  {
    _id: 'role-moderator-sample-id-12345678',
    name: 'moderator',
    permissions: [
      'create_support',
      'read_support',
      'update_support',
      'delete_support',
      //messages
      'create_messages',
      'read_messages',
      'update_messages',
      'delete_messages'
    ]
  },
  {
    _id: 'role-admin-sample-id-12345678',
    name: 'admin',
    permissions: [
      'create_support',
      'read_support',
      'update_support',
      'delete_support',
      //messages
      'create_messages',
      'read_messages',
      'update_messages',
      'delete_messages',
      //admin-tools
      'create_admin_tools',
      'read_admin_tools',
      'update_admin_tools',
      'delete_admin_tools'
    ]
  }
]

export const MOCK_DATABASE_LEVEL_2 = {
  ID: 'trungquandev-sample-id-12345678',
  EMAIL: 'orangematernity@gmail.com',
  PASSWORD: 'trungquandev@123',
  ROLE: 'Client' // role phải là unique và ăn theo đúng name với bảng role trong DB như trên
}
