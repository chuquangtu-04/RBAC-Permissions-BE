import { Navigate, Outlet } from 'react-router-dom'
import { usePermission } from '~/hooks/usePermission'
import { usePermission2 } from '~/hooks/usePermission'
import { roles } from '~/config/rbacConfig'
function RbacRouter({
  requiredPermission,
  redirectTo = '/access-denied',
  children
}) {
  const user = JSON.parse(localStorage.getItem('userInfo'))
  const userRole = user?.role || roles.CLIENT

  // Nếu như user không có quyền hạn thì điều hướng tới trang access-denied
  const { hasPermission } = usePermission2(userRole)
  if (!hasPermission(requiredPermission)) {
    return <Navigate to={redirectTo} replace={true}/>
  }
  // Dùng Outlet (cách này thường dùng cho dự án xài react-router-dom ver mới từ 6.x.x trở lên) hiện đại và dễ bảo trì.
  return <Outlet />

  // Dùng children (cách này thường dùng cho dự án xài react-router-dom ver cũ từ 5.x.x trở xuống)
  // return children
}
export default RbacRouter