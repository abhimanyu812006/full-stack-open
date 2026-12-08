import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import * as service from '../services/notes'
export const useNotes=()=>{const client=useQueryClient();const notes=useQuery({queryKey:['notes'],queryFn:service.getAll,retry:false});const add=useMutation({mutationFn:service.create,onSuccess:()=>client.invalidateQueries({queryKey:['notes']})});const toggle=useMutation({mutationFn:service.toggle,onSuccess:()=>client.invalidateQueries({queryKey:['notes']})});return { ...notes, add, toggle }}
