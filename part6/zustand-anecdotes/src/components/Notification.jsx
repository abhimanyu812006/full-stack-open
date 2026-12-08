import { useNotificationStore } from '../store'
export default function Notification() { const message = useNotificationStore((s) => s.message); return message ? <div className="notification">{message}</div> : null }
