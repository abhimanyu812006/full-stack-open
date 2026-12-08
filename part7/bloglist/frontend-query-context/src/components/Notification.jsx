import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'

const Notification = ({ message, type }) => {
  if (!message) return null

  return (
    <Box sx={{ mb: 2 }}>
      <Alert severity={type === 'error' ? 'error' : 'success'}>{message}</Alert>
    </Box>
  )
}

export default Notification
