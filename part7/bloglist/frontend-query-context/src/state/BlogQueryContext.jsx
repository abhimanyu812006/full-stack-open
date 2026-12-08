import { createContext,useContext,useReducer } from 'react'
const Context=createContext()
const reducer=(state,action)=>action.type==='setUser'?{...state,user:action.user}:action.type==='notify'?{...state,notification:action.message}:state
export const BlogQueryProvider=({children})=>{const[state,dispatch]=useReducer(reducer,{user:null,notification:null});return <Context.Provider value={{state,dispatch}}>{children}</Context.Provider>}
export const useBlogQueryContext=()=>useContext(Context)
