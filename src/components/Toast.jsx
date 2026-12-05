import { useStore } from '../store.jsx'
import Icon from './Icon.jsx'

export default function Toast() {
  const { toast } = useStore()
  if (!toast) return null
  return (
    <div className="toast" key={toast.id} role="status">
      <Icon name="check" size={18} stroke={2.5} />
      <span>{toast.msg}</span>
    </div>
  )
}
