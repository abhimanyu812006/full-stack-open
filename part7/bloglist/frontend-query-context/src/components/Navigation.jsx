import AppBar from '@mui/material/AppBar'
import Button from '@mui/material/Button'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import { Link } from 'react-router-dom'

const Navigation = ({ user, onLogout }) => (
  <AppBar position="static" sx={{ mb: 3, borderRadius: 2 }}>
    <Toolbar>
      <Typography component={Link} to="/" color="inherit" sx={{ flexGrow: 1, textDecoration: 'none', fontWeight: 700 }}>
        Bloglist
      </Typography>
      <Button component={Link} to="/" color="inherit">blogs</Button>
      <Button component={Link} to="/users" color="inherit">users</Button>
      {user && <Button component={Link} to="/new" color="inherit">new blog</Button>}
      {user ? (
        <>
          <Typography sx={{ mx: 1 }}>{user.name || user.username} logged in</Typography>
          <Button color="inherit" onClick={onLogout}>logout</Button>
        </>
      ) : <Button component={Link} to="/login" color="inherit">login</Button>}
    </Toolbar>
  </AppBar>
)

export default Navigation
