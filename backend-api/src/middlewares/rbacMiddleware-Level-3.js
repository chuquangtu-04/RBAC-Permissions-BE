// MidlleWare này sẽ đảm bảo nhiệm vụ quan trọng: lấy và xác thực cái JWT nhận được từ phía FE có hợp lệ hay không
import { StatusCodes } from 'http-status-codes'
import { MOCK_ROLES_LEVEL_3 } from '~/models/mockDatabase-level-3'
import { getPermissionsFromRole } from '~/utils/rbacUtils'
// Middleware Level 2 phức tạp hơn level 1: lúc này chúng ta sẽ nhận tham số đầu vào là một mảng các permissions được phép truy cập vào API.


//nhận vào requiredPermissions là một mảng những permission được phép truy cập vào API
const isValidPermission = (requiredPermissions) => {
  return async (req, res, next) => {
    try {
    // Bước 01: Phải hiểu được luồng: middleware RBAC sẽ luôn chạy sau authMiddleware, vì vậy đảm bảo JWT token phải hợp lệ và đã có dữ liệu decoded.
    // console.log(req.jwtDecoded)

      // Bước 02: Lấy role của user trong dữ liệu payload decoded của jwt token.
      // Lưu ý tùy vào từng loại dự án, nếu sẵn sàng đánh đổi về hiệu năng thì có những dự án sẽ truy cập vào Database ở bước này để lấy full thông tin user (bao gồm cả role) từ DB ra và sử dụng

      // Với trường hợp level 3 này thì roles sẽ là 1 mảng (viết roles: số nhiều nhé), mình để tạm số ít
      // (req.jwtDecoded.role) đỡ phải sửa code.

      const userRole = req.jwtDecoded.role

      // Bước 03: Kiểm tra role
      if (!Array.isArray(userRole) || userRole.length === 0) {
        res.status(StatusCodes.FORBIDDEN).json({ message: 'Forbidden: Có vấn đề với role của bạn!' })
        return
      }
      // Bước 04: Dựa theo mảng userRoles của user rồi tìm tiếp trong database để lấy đầy đủ thông tin của role đó
      // Đối với các thao tác cần hiệu suất cao khi duyệt qua các phần tử thì dùng Set object để tối ưu hiệu
      // năng xử lý (tìm kiếm / thêm / xóa) hơn xử lý array thông thường
      // Ví dụ Array.includes() sẽ chậm: O(n) nếu so với Set.has() có độ phức tạp O(1)
      let userPermissions = new Set()
      for (const roleName of userRole) {
        const rolePermissions = await getPermissionsFromRole(roleName)
        rolePermissions.forEach(i => userPermissions.add(i))
      }

      console.log('userPermissions: ', userPermissions)
      console.log('userPermissions: ', Array.from(userPermissions))

      //  * Bước 5: Kiểm tra quyền truy cập.
      //  * Lưu ý: nếu không cung cấp mảng requiredPermissions hoặc mảng requiredPermissions là rỗng thì ý nghĩa ở đây thường là không check quyền => luôn cho phép truy cập API.
      //  * Hàm Every của js sẽ luôn trả về true nếu như mảng sử dụng là rỗng.
      const hasPermission = requiredPermissions?.every(i => userPermissions.has(i))
      if (!hasPermission) {
        res.status(StatusCodes.FORBIDDEN).json({ message: 'Bạn không đủ quyền truy cập vào API này!' })
        return
      }
      // Bước 06: Nếu role và permission hợp lệ thì cho phép request đi tiếp sang validation or controller
      next()
    } catch (error) {
      console.log('Error from rbacMiddleware_level_3')
      res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ message: 'Oops! Something went wrong.' })
    }
  }
}
export const rbacMiddleware_Level_3 = { isValidPermission }