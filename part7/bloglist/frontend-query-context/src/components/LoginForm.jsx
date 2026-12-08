import { useState } from 'react'
import Button from '@mui/material/Button'
import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'

const LoginForm = ({ onLogin }) => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const submit = (event) => {
    event.preventDefault()
    onLogin({ username, password })
  }

  return (
    <Paper component="form" onSubmit={submit} sx={{ p: 3, maxWidth: 420, mx: 'auto' }}>
      <Typography variant="h5" component="h2" gutterBottom>Log in to application</Typography>
      <Stack spacing={2}>
        <TextField label="username" value={username} onChange={(event) => setUsername(event.target.value)} />
        <TextField label="password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} />
        <Button type="submit" variant="contained">login</Button>
      </Stack>
    </Paper>
  )
}

export default LoginForm
