import { useState } from 'react'
import Button from '@mui/material/Button'
import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'

export const BlogForm = ({ onCreate }) => {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [url, setUrl] = useState('')

  const submit = (event) => {
    event.preventDefault()
    onCreate({ title, author, url })
    setTitle('')
    setAuthor('')
    setUrl('')
  }

  return (
    <Paper component="form" onSubmit={submit} sx={{ p: 3, maxWidth: 560 }}>
      <Typography variant="h5" component="h2" gutterBottom>Create new blog</Typography>
      <Stack spacing={2}>
        <TextField label="title" value={title} onChange={(event) => setTitle(event.target.value)} required />
        <TextField label="author" value={author} onChange={(event) => setAuthor(event.target.value)} />
        <TextField label="url" value={url} onChange={(event) => setUrl(event.target.value)} required />
        <Button type="submit" variant="contained">create</Button>
      </Stack>
    </Paper>
  )
}

export default BlogForm
