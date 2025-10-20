/* eslint-disable no-unused-vars */
import { Navigate, Outlet, Route, Routes } from 'react-router-dom'
import Dashboard from '~/pages/Dashboard'
import Login from '~/pages/Login'
import NotFound from './404/NotFound'
import AccessDenied from './404/AccessDenied'
import { usePermission } from './hooks/usePermission'
import { useLocation } from 'react-router-dom'
import { permissions } from './config/rbacConfig'
import RbacRouter from './core/RbacRoute'

const ProtectedRouters = () => {
  const user = JSON.parse(localStorage.getItem('userInfo'))
  if (!user) return <Navigate to='/login' replace={true}/>
  return <Outlet/>
}

// Cách này tự code chưa chuẩn
// const ProtectedRouters = () => {
//   const user = JSON.parse(localStorage.getItem('userInfo'))
//   const userRole = user?.role
//   const { hasPermission } = usePermission(userRole)
//   const location = useLocation().pathname
//   const nameLocation = location.substring(location.length - (location.length-1))

//   const featurePermission = Object.values(permissions).filter(tab => {
//     return tab.includes(nameLocation)
//   })
//   if (user) {
//     if (hasPermission(featurePermission[0])) return <Outlet/>
//     return <Navigate to='/access-denied' replace={true}/>
//   }
//   return <Navigate to='/login' replace={true}/>
// }

const UnauthorizedRouters = () => {
  const user = JSON.parse(localStorage.getItem('userInfo'))
  if (!user) return <Outlet/>
  return <Navigate to='/dashboard' replace={true}/>
}

function App() {
  return (
    <Routes>
      <Route path='/' element={
        <Navigate to="/login" replace={true} />
      } />

      <Route element={<UnauthorizedRouters/>}>
        <Route path='/login' element={<Login />} />
      </Route>

      <Route element={<ProtectedRouters />}>
        {/* Tất cả element ở đây đều gọi tới cùng component Dashboard vì chúng ta đang gom chung các pages dưới dạng tabs và code hết trong component Dashboard này để test cho gọn, thực tế thì sẽ tách pages và component khác nhau tùy dự án nhé. */}

        {/* Nếu RoleAccessRoute viết code theo cách trả về Outlet thì dùng cách này */}
        {/* (cách này thường dùng cho dự án xài react-router-dom ver mới từ 6.x.x trở lên) trông hiện đại và dễ bảo trì hơn */}
        <Route element={<RbacRouter requiredPermission={permissions.VIEW_DASHBOARD}/>}>
          <Route path='/dashboard' element={<Dashboard />} />
        </Route>
        <Route element={<RbacRouter requiredPermission={permissions.VIEW_SUPPORT}/>}>
          <Route path='/support' element={<Dashboard />} />
        </Route>
        <Route element={<RbacRouter requiredPermission={permissions.VIEW_MESSAGES}/>}>
          <Route path='/messages' element={<Dashboard />} />
        </Route>
        <Route element={<RbacRouter requiredPermission={permissions.VIEW_REVENUE}/>}>
          <Route path='/revenue' element={<Dashboard />} />
        </Route>
        <Route element={<RbacRouter requiredPermission={permissions.VIEW_ADMIN_TOOLS}/>}>
          <Route path='/admin-tools' element={<Dashboard />} />
        </Route>

        {/* Nếu RoleAccessRoute viết code theo cách trả về children thì dùng cách này */}
        {/* (cách này thường dùng cho dự án xài react-router-dom ver cũ từ 5.x.x trở xuống)  */}
        {/* <Route
          path='/messages'
          element={<RbacRouter requiredPermission={permissions.VIEW_MESSAGES}>
            <Dashboard />
          </RbacRouter>}
        /> */}
      </Route>

      {/* Not Found */}
      <Route path='/access-denied' element={<AccessDenied/>} />
      <Route path='*' element={<NotFound />} />
    </Routes>
  )
}

export default App
