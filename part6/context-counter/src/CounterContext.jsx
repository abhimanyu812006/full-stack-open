import { createContext,useContext,useState } from 'react'
const Context=createContext()
const initial=[{id:1,content:'If it hurts, do it more often',votes:0},{id:2,content:'Premature optimization is the root of all evil',votes:0}]
export const CounterProvider=({children})=>{const[anecdotes,setAnecdotes]=useState(initial);const vote=(id)=>setAnecdotes(xs=>xs.map(x=>x.id===id?{...x,votes:x.votes+1}:x));const add=(content)=>{if(content.length<5)throw Error('anecdote must be at least 5 characters');setAnecdotes(xs=>xs.concat({id:Date.now(),content,votes:0}))};return <Context.Provider value={{anecdotes,vote,add}}>{children}</Context.Provider>}
export const useCounter=()=>useContext(Context)
