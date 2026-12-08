import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Link from '@mui/material/Link'
import Typography from '@mui/material/Typography'
import { Link as RouterLink } from 'react-router-dom'

const BlogView = ({ blog, user, onLike, onDelete }) => {
  if (!blog) return <p>Blog not found</p>

  const creatorId = blog.user?.id ?? blog.user?._id ?? blog.user
  const userId = user?.id ?? user?._id

  return (
    <Card className="single-blog" sx={{ maxWidth: 720 }}>
      <CardContent>
        <Typography variant="h4" component="h2">{blog.title}</Typography>
        <Typography variant="subtitle1">by {blog.author}</Typography>
        <Link href={blog.url} target="_blank" rel="noreferrer">{blog.url}</Link>
        <Typography sx={{ mt: 1 }}>likes {blog.likes}</Typography>
        <Typography>added by {blog.user?.name ?? blog.user?.username ?? 'unknown user'}</Typography>
        {user && <Button onClick={() => onLike(blog)} sx={{ mt: 1 }}>like</Button>}
        {userId && userId === creatorId && <Button color="error" onClick={() => onDelete(blog)}>remove</Button>}
      </CardContent>
      <Button component={RouterLink} to="/" sx={{ m: 2 }}>back to blogs</Button>
    </Card>
  )
}

export default BlogView
