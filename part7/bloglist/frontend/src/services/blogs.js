import axios from 'axios'

const baseUrl = '/api/blogs'

const getAll = () => axios.get(baseUrl).then((response) => response.data)
const authConfig = (user) => ({ headers: { Authorization: `Bearer ${user.token}` } })
const create = (blog, user) => axios.post(baseUrl, blog, authConfig(user)).then((response) => response.data)
const update = (id, blog, user) => axios.put(`${baseUrl}/${id}`, blog, authConfig(user)).then((response) => response.data)
const remove = (id, user) => axios.delete(`${baseUrl}/${id}`, authConfig(user)).then((response) => response.data)
const addComment = (id, comment) => axios.post(`${baseUrl}/${id}/comments`, { comment }).then((response) => response.data)

export default { getAll, create, update, remove, addComment }
