import { create } from 'zustand'
const savedUser=typeof window==='undefined'?null:JSON.parse(window.localStorage.getItem('loggedBlogappUser')||'null')
export const useBlogStore=create(set=>({blogs:[],user:savedUser,notification:null,setBlogs:blogs=>set({blogs}),setUser:user=>set({user}),setNotification:notification=>set({notification}),addBlog:blog=>set(s=>({blogs:s.blogs.concat(blog)})),replaceBlog:blog=>set(s=>({blogs:s.blogs.map(x=>x.id===blog.id?blog:x)})),removeBlog:id=>set(s=>({blogs:s.blogs.filter(x=>x.id!==id)}))}))
