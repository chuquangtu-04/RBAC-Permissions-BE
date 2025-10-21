import { MOCK_ROLES_LEVEL_3 } from '~/models/mockDatabase-level-3'
// Lấy tất cả quyền (permissions) của một role, bao gồm quyền kế thừa
export const getPermissionsFromRole = async (roleName) => {
  // Thực tế bước này sẽ await vào DB bằng roles để lấy role từ Database nên cứ để func là async
  const role = MOCK_ROLES_LEVEL_3.find(i => i.name === roleName)
  // Nếu role không tồn tại thì trả về mảng rỗng, nghĩa là user không có quyền gì cả
  if (!role) return []

  // Bước 04: Dựa theo mảng userRoles của user rồi tìm tiếp trong database để lấy đầy đủ thông tin của role đó
  // Đối với các thao tác cần hiệu suất cao khi duyệt qua các phần tử thì dùng Set object để tối ưu hiệu
  // năng xử lý (tìm kiếm / thêm / xóa) hơn xử lý array thông thường
  // Ví dụ Array.includes() sẽ chậm: O(n) nếu so với Set.has() có độ phức tạp O(1)
  let permissions = new Set(role.permissions)
  // Xử lý kế thừa quyền nếu như role có tồn tại field inherits với dữ liệu
  if (Array.isArray(role.inherits) && role.inherits.length > 0) {
    for (const inheritedRoleName of role.inherits) {
      // Đệ quy lại chính fun này để lấy toàn bộ quyền kế thừa của role hiện tại
      const inheritedPermission = await getPermissionsFromRole(inheritedRoleName)
      inheritedPermission.forEach(i => permissions.add(i))
    }
  }
  //Trả về kết quả là một mảng các permission nên sẽ dùng Array.from() vì permissions đang ở dạng Set object.
  return Array.from(permissions)
}