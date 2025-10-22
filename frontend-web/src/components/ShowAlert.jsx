import { Typography } from '@mui/material'
import Alert from '@mui/material/Alert'

function ShowAlert({ user }) {
  return ( <>
    <Alert severity="info"
      sx={{
        '.MuiAlert-message': { overflow: 'hidden' },
        width: { md: 'max-content' }
      }}>
          Đây là trang Dashboard sau khi user:&nbsp;
      <Typography variant="span" sx={{ fontWeight: 'bold', '&:hover': { color: '#fdba26' } }}>{user?.email}</Typography>
          &nbsp; đăng nhập thành công thì mới cho truy cập vào.
    </Alert>

    <Alert severity="success"
      variant='outlined'
      sx={{
        '.MuiAlert-message': { overflow: 'hidden' },
        width: { md: 'max-content' }
      }}>
          Role hiện tại của User đang đăng nhập là:&nbsp;
      <Typography variant="span" sx={{ fontWeight: 'bold', '&:hover': { color: '#fdba26' } }}>
        {Array.isArray(user?.role) ?
          user?.role.map(i => i+' ')
          : user?.role }
      </Typography>
    </Alert>
  </> )
}

export default ShowAlert