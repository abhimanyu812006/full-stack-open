import { Link } from 'react-router-dom'
import Blog from './Blog'

const BlogList = ({ blogs, user, onLike, onDelete }) => (
  <div>
    <h2>blogs</h2>
    {blogs.map((blog) => (
      <div key={blog.id}>
        <Link to={`/blogs/${blog.id}`} className="blog-link">
          <strong>{blog.title}</strong>
        </Link>
        <Blog blog={blog} user={user} onLike={onLike} onDelete={onDelete} />
      </div>
    ))}
  </div>
)

export default BlogList
