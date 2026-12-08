import { useState } from 'react'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardActions from '@mui/material/CardActions'
import Link from '@mui/material/Link'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'

export const Blog = ({ blog, user, onLike, onDelete }) => {
  const [visible, setVisible] = useState(false)
  const creatorId = blog.user?.id ?? blog.user?._id ?? blog.user
  const userId = user?.id ?? user?._id
  const isCreator = Boolean(userId && creatorId && userId === creatorId)

  return (
    <Card data-testid="blog" sx={{ mb: 1.5 }}>
      <CardContent>
        <Typography className="blog-title" variant="h6">{blog.title}</Typography>
        <Typography className="blog-author" color="text.secondary">{blog.author}</Typography>
        {visible && (
          <Stack className="blog-details" spacing={1} sx={{ mt: 1 }}>
            <Link href={blog.url} target="_blank" rel="noreferrer" className="blog-url">{blog.url}</Link>
            <Typography className="blog-likes">likes {blog.likes}</Typography>
            <Typography>added by {blog.user?.name ?? blog.user?.username ?? 'unknown user'}</Typography>
            {user && <Button className="like-button" variant="outlined" size="small" onClick={() => onLike(blog)}>like</Button>}
            {isCreator && <Button className="delete-button" color="error" size="small" onClick={() => onDelete(blog)}>remove</Button>}
          </Stack>
        )}
      </CardContent>
      <CardActions>
        <Button className="view-button" size="small" onClick={() => setVisible((current) => !current)}>
          {visible ? 'hide' : 'view'}
        </Button>
      </CardActions>
    </Card>
  )
}

export default Blog
