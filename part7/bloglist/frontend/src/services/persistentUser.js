const key='loggedBlogappUser'
const getUser=()=>{const raw=window.localStorage.getItem(key);return raw?JSON.parse(raw):null}
const saveUser=user=>window.localStorage.setItem(key,JSON.stringify(user))
const removeUser=()=>window.localStorage.removeItem(key)
export default { getUser,saveUser,removeUser };export { getUser,saveUser,removeUser }
