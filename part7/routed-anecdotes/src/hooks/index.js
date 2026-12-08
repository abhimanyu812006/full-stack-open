import { useEffect,useState } from 'react'
import * as service from '../services/anecdotes'
export const useField=(type)=>{const[value,setValue]=useState('');const onChange=e=>setValue(e.target.value);const reset=()=>setValue('');return {type,value,onChange,reset}}
export const useAnecdotes=()=>{const[anecdotes,setAnecdotes]=useState([]);useEffect(()=>{service.getAll().then(setAnecdotes)},[]);const addAnecdote=async(content)=>{const created=await service.create(content);setAnecdotes(xs=>xs.concat(created))};const deleteAnecdote=async(id)=>{await service.remove(id);setAnecdotes(xs=>xs.filter(x=>x.id!==id))};return {anecdotes,addAnecdote,deleteAnecdote}}
