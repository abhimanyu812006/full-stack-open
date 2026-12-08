import { useState } from 'react'

export const useNotification = () => {
  const [notification, setNotification] = useState({ message: '', type: '' })

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type })
    window.setTimeout(() => setNotification({ message: '', type: '' }), 4000)
  }

  return [notification, showNotification]
}
