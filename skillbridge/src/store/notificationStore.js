import { create } from 'zustand'
import { getUnreadCount } from '../services/mockApi'

// Global state with Zustand (a lighter alternative to Redux).
// Any component can read or update the unread count, with no Provider needed:
//   const unread = useNotificationStore((state) => state.unread)
export const useNotificationStore = create((set) => ({
  unread: getUnreadCount(),
  refreshUnread: () => set({ unread: getUnreadCount() })
}))
