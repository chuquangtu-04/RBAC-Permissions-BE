import { Button } from '@mui/material'

function ButtonLogout({ handleLogout }) {
  return (
    <>
      <Button
        type='button'
        variant='contained'
        color='info'
        size='large'
        sx={{ mt: 2, maxWidth: 'min-content', alignSelf: 'flex-end' }}
        onClick={handleLogout}
      >
          Logout
      </Button>
    </>
  )
}

export default ButtonLogout