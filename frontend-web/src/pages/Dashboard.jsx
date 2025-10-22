import TabContext from '@mui/lab/TabContext'
import TabList from '@mui/lab/TabList'
import TabPanel from '@mui/lab/TabPanel'
import { Alert, Stack } from '@mui/material'
import Box from '@mui/material/Box'
import CircularProgress from '@mui/material/CircularProgress'
import Tab from '@mui/material/Tab'
import Typography from '@mui/material/Typography'
import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { handleLogOutAPI } from '~/apis'
import ButtonLogout from '~/components/ButtonLogout'
import ShowAlert from '~/components/ShowAlert'
import authorizedAxiosInstance from '~/utils/authorizedAxios'
import { API_ROOT, TAB_URLS } from '~/utils/constants'
import { usePermission } from '~/hooks/usePermission'
import { usePermission2 } from '~/hooks/usePermission'
import { permissions } from '~/config/rbacConfig'

function Dashboard() {
  const [user, setUser] = useState(null)
  const navigate = useNavigate()
  const location = useLocation()
  const { hasPermission } = usePermission2(user?.role)

  // fn này có nhiệm vụ lấy ra giá trị tab dựa theo url sau khi refresh trang
  const getDefaultActiveFrom = () => {
    let activeTab = TAB_URLS.DASHBOARD
    Object.values(TAB_URLS).forEach(tab => {
      if (location.pathname.includes(tab)) activeTab = tab
    })
    return activeTab
  }

  const [tab, setTab] = useState(getDefaultActiveFrom())

  useEffect(() => {
    const fetchData = async () => {
      const res = await authorizedAxiosInstance.get(`${API_ROOT}/v1/dashboards/access`)
      setUser(res.data)
    }
    fetchData()
  }, [])

  const handleLogout = async () => {
    // Gọi API logout
    await handleLogOutAPI()
    // Nếu trường hợp dùng cookie thì xóa userInfo trong localStorage đi
    localStorage.removeItem('userInfo')
    // Điều hướng tới trang login sau khi logout thành công
    navigate('/login')
  }

  const handleChange = (event, newTab) => {
    setTab(newTab)
  }

  if (!user) {
    return (
      <Box sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 2,
        width: '100vw',
        height: '100vh'
      }}>
        <CircularProgress />
        <Typography>Loading dashboard user...</Typography>
      </Box>
    )
  }
  return (
    <Box sx={{
      maxWidth: '1120px',
      margin: '0 auto',
      display: 'flex',
      justifyContent: 'center',
      flexDirection: 'column',
      padding: '0 1em'
    }}>
      <Stack spacing={2} sx={{ marginTop: '20px' }}>
        {/* Alert */}
        <ShowAlert user={user}/>

        {/* Khu vực phân quyền truy cập sử dụng MUI Tabs cho đơn giản để test các trang khác nhau */}
        <Box sx={{ width: '100%', typography: 'body1' }}>
          <TabContext value={tab}>
            <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
              <TabList onChange={handleChange} aria-label="lab API tabs example">
                {hasPermission(permissions.VIEW_DASHBOARD) && <Tab label="DASHBOARD" value={TAB_URLS.DASHBOARD} component={Link} to='/dashboard'/> }
                {hasPermission(permissions.VIEW_SUPPORT) && <Tab label="SUPPORT" value={TAB_URLS.SUPPORT} component={Link} to='/support'/> }
                {hasPermission(permissions.VIEW_MESSAGES) && <Tab label="MESSAGES" value={TAB_URLS.MESSAGES} component={Link} to='/messages'/> }
                {hasPermission(permissions.VIEW_REVENUE) && <Tab label="REVENUE" value={TAB_URLS.REVENUE} component={Link} to='/revenue'/> }
                {hasPermission(permissions.VIEW_ADMIN_TOOLS) && <Tab label="ADMIN TOOLS" value={TAB_URLS.ADMIN_TOOLS} component={Link} to='/admin-tools'/> }
              </TabList>
            </Box>
            {hasPermission(permissions.VIEW_DASHBOARD) && <TabPanel value={TAB_URLS.DASHBOARD}>
              <Alert severity='success' sx={{ width: 'max-content' }}>
                Nội dung trang Dashboard chung cho tất cả các Roles!
              </Alert>
            </TabPanel> }
            {hasPermission(permissions.VIEW_SUPPORT) && <TabPanel value={TAB_URLS.SUPPORT}>
              <Alert severity='success' sx={{ width: 'max-content' }}>
                Nội dung trang Support!
              </Alert>
            </TabPanel> }
            {hasPermission(permissions.VIEW_MESSAGES) && <TabPanel value={TAB_URLS.MESSAGES}>
              <Alert severity='info' sx={{ width: 'max-content' }}>
                Nội dung trang Message!
              </Alert>
            </TabPanel> }
            {hasPermission(permissions.VIEW_REVENUE) && <TabPanel value={TAB_URLS.REVENUE}>
              <Alert severity='warning' sx={{ width: 'max-content' }}>
                Nội dung trang Revenue!
              </Alert>
            </TabPanel> }
            {hasPermission(permissions.VIEW_ADMIN_TOOLS) && <TabPanel value={TAB_URLS.ADMIN_TOOLS}>
              <Alert severity='error' sx={{ width: 'max-content' }}>
                Nội dung trang Admin Tools!
              </Alert>
            </TabPanel> }
          </TabContext>
        </Box>

        {/* Logout */}
        <ButtonLogout handleLogout={handleLogout}/>
      </Stack>
    </Box>
  )
}

export default Dashboard
