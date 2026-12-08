const url='/api/notes'
const request=async(path='',options)=>{const r=await fetch(url+path,options);if(!r.ok)throw Error('note service not available');return r.json()}
export const getAll=()=>request(); export const create=(content)=>request('',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({content,important:false})}); export const toggle=(note)=>request(`/${note.id}`,{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify({...note,important:!note.important})})
