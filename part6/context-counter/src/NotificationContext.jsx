import { createContext,useContext,useState } from 'react'
const Context=createContext()
export const NotificationProvider=({children})=>{const[message,setMessage]=useState('');const notify=(text)=>{setMessage(text);setTimeout(()=>setMessage(''),5000)};return <Context.Provider value={{message,notify}}>{children}</Context.Provider>}
export const useNotify=()=>useContext(Context)
