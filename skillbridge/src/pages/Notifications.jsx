import { useState } from 'react'
import DashboardLayout from '../components/DashboardLayout'
import PageState from '../components/PageState'
import Tabs from '../components/Tabs'
import useAsync from '../hooks/useAsync'
import { useToast } from '../context/ToastContext'
import { useNotificationStore } from '../store/notificationStore'
import { getNotifications, markNotificationRead, markAllNotificationsRead } from '../services/mockApi'

export default function Notifications() {
  const { data: notifications, loading, error, reload, setData } = useAsync(getNotifications)
  const { showToast } = useToast()
  const refreshUnread = useNotificationStore((state) => state.refreshUnread)
  const [tab, setTab] = useState('all')

  const update = async (action, message) => {
    try {
      setData(await action())
      refreshUnread() // updates the red badge in sidebar and navbar
      if (message) showToast(message)
    } catch (err) {
      showToast(err.message, 'danger')
    }
  }

  const unreadCount = notifications ? notifications.filter((n) => !n.read).length : 0
  const shown = notifications ? notifications.filter((n) => tab === 'all' || !n.read) : []

  return (
    <DashboardLayout>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4 className="mb-0">Notifications</h4>
        <button className="btn btn-sm btn-outline-secondary" disabled={unreadCount === 0}
          onClick={() => update(markAllNotificationsRead, 'All notifications marked as read')}>
          Mark all as read
        </button>
      </div>

      <PageState loading={loading} error={error} onRetry={reload}>
        <Tabs
          tabs={[
            { key: 'all', label: 'All' },
            { key: 'unread', label: `Unread (${unreadCount})` }
          ]}
          active={tab}
          onChange={setTab}
        />

        <div className="card stat-card">
          {shown.map((n) => (
            <div key={n.id}
              className={`p-3 border-bottom d-flex justify-content-between align-items-center ${n.read ? '' : 'bg-body-tertiary'}`}>
              <span>{n.text}</span>
              {!n.read && (
                <button className="btn btn-sm btn-link" onClick={() => update(() => markNotificationRead(n.id))}>
                  Mark as read
                </button>
              )}
            </div>
          ))}
          {shown.length === 0 && <p className="text-muted p-3 mb-0">No notifications.</p>}
        </div>
      </PageState>
    </DashboardLayout>
  )
}
