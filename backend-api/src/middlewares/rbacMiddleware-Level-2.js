// MidlleWare này sẽ đảm bảo nhiệm vụ quan trọng: lấy và xác thực cái JWT nhận được từ phía FE có hợp lệ hay không
import { StatusCodes } from 'http-status-codes'
import { MOCK_ROLES_LEVEL_2 } from '~/models/mockDatabase-level-2'
// Middleware Level 2 phức tạp hơn level 1: lúc này chúng ta sẽ nhận tham số đầu vào là một mảng các permissions được phép truy cập vào API.

//nhận vào requiredPermissions là một mảng những permission được phép truy cập vào API
const isValidPermission = (requiredPermissions) => async (req, res, next) => {
  try {
    // Bước 01: Phải hiểu được luồng: middleware RBAC sẽ luôn chạy sau authMiddleware, vì vậy đảm bảo JWT token phải hợp lệ và đã có dữ liệu decoded.
    // console.log(req.jwtDecoded)

    // Bước 02: Lấy role của user trong dữ liệu payload decoded của jwt token.
    // Lưu ý tùy vào từng loại dự án, nếu sẵn sàng đánh đổi về hiệu năng thì có những dự án sẽ truy cập vào Database ở bước này để lấy full thông tin user (bao gồm cả role) từ DB ra và sử dụng
    const userRole = req.jwtDecoded.role

    // Bước 03: Kiểm tra role
    if (!userRole) {
      res.status(StatusCodes.FORBIDDEN).json({ message: 'Forbidden: Có vấn đề với role của bạn!' })
      return
    }
    // Bước 04: Dựa theo role của user rồi tìm tiếp trong permission để lấy đầy đủ thông tin của role đó
    const fullUserRole = MOCK_ROLES_LEVEL_2.find(i => i.name === userRole)
    if (!fullUserRole) {
      res.status(StatusCodes.FORBIDDEN).json({ message: 'Forbidden: không tồn tại role của bạn trong hệ thống' })
      return
    }

    //  * Bước 5: Kiểm tra quyền truy cập.
    //  * Lưu ý: nếu không cung cấp mảng requiredPermissions hoặc mảng requiredPermissions là rỗng thì ý nghĩa ở đây thường là không check quyền => luôn cho phép truy cập API.
    //  * Hàm Every của js sẽ luôn trả về true nếu như mảng sử dụng là rỗng.
    const hasPermission = requiredPermissions?.every(i => fullUserRole.permissions.includes(i))
    if (!hasPermission) {
      res.status(StatusCodes.FORBIDDEN).json({ message: 'Bạn không đủ quyền truy cập vào API này!' })
      return
    }
    // Bước 06: Nếu role và permission hợp lệ thì cho phép request đi tiếp sang validation or controller
    next()
  } catch (error) {
    console.log('Error from rbacMiddleware_level_2')
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ message: 'Oops! Something went wrong.' })
  }
}
export const rbacMiddleware_Level_2 = { isValidPermission }