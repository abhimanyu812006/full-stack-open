import axios from 'axios'

const getAll = () => axios.get('/api/users').then((response) => response.data)
const create = (user) => axios.post('/api/users', user).then((response) => response.data)

export default { getAll, create }
