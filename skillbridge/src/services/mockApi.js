// Fake backend. Every function waits a little (like a real network call)
// and works on an in-memory copy of the mock data, so adding, deleting
// and requesting things really change what the pages show.
//
// When the real Express + MySQL backend is ready, replace the body of each
// function with an axios call from services/api.js, for example:
//   export const getBrowseSkills = () => api.get('/skills').then((r) => r.data)
// The pages will not need to change.

import {
  mockUser, mockReviews, mockActivity, mockStudents, mockNotifications,
  mockFriends, mockFriendRequests, mockSuggestedStudents, mockConversations,
  mockExchanges, mockAllSkills, mockAdminUsers, mockAdminStats,
  mockReports, mockMonthlyStats, mockAutoReplies
} from '../data/mockData'

const copy = (x) => JSON.parse(JSON.stringify(x))
const wait = (ms = 600) => new Promise((resolve) => setTimeout(resolve, ms))
let nextId = 1000

// ---- "Demo error" switch (so you can show the error + Retry state) ----
let simulateError = false
export const setSimulateError = (on) => { simulateError = on }
export const getSimulateError = () => simulateError

// Every call goes through this: wait, maybe fail, then run the action
async function call(action, ms) {
  await wait(ms)
  if (simulateError) throw new Error('Could not reach the server. Please try again.')
  return action()
}

// ---- the in-memory "database" ----
const db = {
  profile: copy(mockUser),
  reviews: copy(mockReviews),
  activity: copy(mockActivity),
  students: copy(mockStudents),
  notifications: copy(mockNotifications),
  friends: copy(mockFriends),
  friendRequests: copy(mockFriendRequests),
  suggested: copy(mockSuggestedStudents),
  sentFriendIds: [],
  conversations: copy(mockConversations),
  exchanges: copy(mockExchanges),
  skills: copy(mockAllSkills),
  adminUsers: copy(mockAdminUsers),
  adminStats: copy(mockAdminStats),
  reports: copy(mockReports)
}

const clockTime = () =>
  new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

const addActivity = (text) => db.activity.unshift(text)
const addNotification = (text) =>
  db.notifications.unshift({ id: nextId++, text, read: false })

// ================= Dashboard / Profile =================
export const getDashboard = () =>
  call(() =>
    copy({
      friends: db.friends.length,
      completedExchanges: db.exchanges.completed.length,
      averageRating: db.profile.averageRating,
      activeExchanges: db.exchanges.active.length,
      pendingRequests: db.exchanges.incoming.length,
      activity: db.activity.slice(0, 6)
    })
  )

export const getProfile = () =>
  call(() => copy({ ...db.profile, reviews: db.reviews }))

export const saveProfile = (form, teachSkills, learnSkills) =>
  call(() => {
    db.profile = {
      ...db.profile,
      name: form.name.trim(),
      branch: form.branch.trim(),
      semester: Number(form.semester),
      aboutMe: form.aboutMe.trim(),
      teachSkills,
      learnSkills
    }
    addActivity('Updated your profile')
    return copy(db.profile)
  })

// ================= My skills (CRUD) =================
export const getMySkills = () => call(() => copy(db.profile.teachSkills))

export const addMySkill = (skill) =>
  call(() => {
    db.profile.teachSkills.push({ id: nextId++, ...skill, name: skill.name.trim() })
    addActivity(`Added a new skill: ${skill.name.trim()}`)
    return copy(db.profile.teachSkills)
  }, 400)

export const updateMySkill = (id, skill) =>
  call(() => {
    db.profile.teachSkills = db.profile.teachSkills.map((s) =>
      s.id === id ? { ...s, ...skill, name: skill.name.trim() } : s
    )
    return copy(db.profile.teachSkills)
  }, 400)

export const deleteMySkill = (id) =>
  call(() => {
    db.profile.teachSkills = db.profile.teachSkills.filter((s) => s.id !== id)
    return copy(db.profile.teachSkills)
  }, 400)

// ================= Browse skills / Discover =================
export const getBrowseSkills = () =>
  call(() => {
    const mine = db.profile.teachSkills.map((s, index) => ({
      ...s,
      teacher: 'You',
      teacherId: db.profile.id,
      // newly added skills have bigger ids, so they count as "newest"
      createdAt: s.id > 999 ? '2026-10-25' : `2026-09-0${(index % 9) + 1}`
    }))
    return copy([...db.skills, ...mine])
  })

export const getStudents = () =>
  call(() =>
    copy(
      db.students.map((s) => ({
        ...s,
        isFriend: db.friends.some((f) => f.id === s.id),
        requested: db.sentFriendIds.includes(s.id)
      }))
    )
  )

export const sendFriendRequest = (student) =>
  call(() => {
    if (!db.sentFriendIds.includes(student.id)) db.sentFriendIds.push(student.id)
    return true
  }, 400)

// ================= Exchanges =================
export const getExchanges = () => call(() => copy(db.exchanges))

export const requestExchange = ({ skill, offer, message }) =>
  call(() => {
    db.exchanges.sent.unshift({
      id: nextId++,
      to: skill.teacher,
      skill: skill.name,
      offer,
      message: message.trim(),
      status: 'Pending'
    })
    addActivity(`Requested ${skill.name} from ${skill.teacher}`)
    addNotification(`Your exchange request for ${skill.name} was sent to ${skill.teacher}`)
    return true
  }, 700)

export const hasRequested = (skill) =>
  db.exchanges.sent.some((r) => r.skill === skill.name && r.to === skill.teacher)

export const acceptExchange = (id) =>
  call(() => {
    const req = db.exchanges.incoming.find((r) => r.id === id)
    db.exchanges.incoming = db.exchanges.incoming.filter((r) => r.id !== id)
    db.exchanges.active.push({ id: req.id, with: req.from, skill: req.skill, role: 'Teaching' })
    addActivity(`Accepted ${req.from}'s request for ${req.skill}`)
    return copy(db.exchanges)
  }, 400)

export const rejectExchange = (id) =>
  call(() => {
    db.exchanges.incoming = db.exchanges.incoming.filter((r) => r.id !== id)
    return copy(db.exchanges)
  }, 400)

export const cancelSentExchange = (id) =>
  call(() => {
    db.exchanges.sent = db.exchanges.sent.filter((r) => r.id !== id)
    return copy(db.exchanges)
  }, 400)

export const completeExchange = (id) =>
  call(() => {
    const ex = db.exchanges.active.find((e) => e.id === id)
    db.exchanges.active = db.exchanges.active.filter((e) => e.id !== id)
    db.exchanges.completed.push({ ...ex, reviewed: false })
    addActivity(`Completed a ${ex.skill} exchange with ${ex.with}`)
    return copy(db.exchanges)
  }, 400)

export const submitReview = (id, rating, text) =>
  call(() => {
    db.exchanges.completed = db.exchanges.completed.map((e) =>
      e.id === id ? { ...e, reviewed: true } : e
    )
    const ex = db.exchanges.completed.find((e) => e.id === id)
    addActivity(`Reviewed ${ex.with} (${rating} stars)`)
    return copy(db.exchanges)
  }, 500)

// ================= Friends =================
export const getFriendsData = () =>
  call(() =>
    copy({
      friends: db.friends,
      requests: db.friendRequests,
      suggested: db.suggested,
      sentIds: db.sentFriendIds
    })
  )

export const acceptFriend = (id) =>
  call(() => {
    const req = db.friendRequests.find((r) => r.id === id)
    db.friends.push({ id: req.id, name: req.name, branch: req.branch })
    db.friendRequests = db.friendRequests.filter((r) => r.id !== id)
    addActivity(`Became friends with ${req.name}`)
    return true
  }, 400)

export const rejectFriend = (id) =>
  call(() => {
    db.friendRequests = db.friendRequests.filter((r) => r.id !== id)
    return true
  }, 400)

export const removeFriend = (id) =>
  call(() => {
    db.friends = db.friends.filter((f) => f.id !== id)
    return true
  }, 400)

// ================= Chat =================
export const getConversations = () => call(() => copy(db.conversations))

export const sendMessage = (conversationId, text) =>
  call(() => {
    db.conversations = db.conversations.map((c) =>
      c.id === conversationId
        ? {
            ...c,
            lastMessage: text,
            messages: [
              ...c.messages,
              { id: nextId++, from: 'me', text, time: clockTime(), seen: false }
            ]
          }
        : c
    )
    return copy(db.conversations)
  }, 250)

// ================= Notifications =================
export const getNotifications = () => call(() => copy(db.notifications))

export const markNotificationRead = (id) =>
  call(() => {
    db.notifications = db.notifications.map((n) => (n.id === id ? { ...n, read: true } : n))
    return copy(db.notifications)
  }, 250)

export const markAllNotificationsRead = () =>
  call(() => {
    db.notifications = db.notifications.map((n) => ({ ...n, read: true }))
    return copy(db.notifications)
  }, 250)

// The sidebar badge reads this directly (no delay, never fails)
export const getUnreadCount = () => db.notifications.filter((n) => !n.read).length

// ================= Admin =================
export const toggleSuspendUser = (id) =>
  call(() => {
    db.adminUsers = db.adminUsers.map((u) =>
      u.id === id ? { ...u, status: u.status === 'active' ? 'suspended' : 'active' } : u
    )
    return copy(db.adminUsers)
  }, 400)

export const deleteUser = (id) =>
  call(() => {
    db.adminUsers = db.adminUsers.filter((u) => u.id !== id)
    return copy(db.adminUsers)
  }, 400)

// ================= Extra: student profile, friend cancel, chat reply, reports =================
export const getStudentById = (id) =>
  call(() => {
    const student = db.students.find((s) => s.id === Number(id))
    if (!student) throw new Error('Student not found')
    return copy({
      ...student,
      isFriend: db.friends.some((f) => f.id === student.id),
      requested: db.sentFriendIds.includes(student.id),
      skills: db.skills.filter((sk) => sk.teacherId === student.id)
    })
  })

export const cancelFriendRequest = (studentId) =>
  call(() => {
    db.sentFriendIds = db.sentFriendIds.filter((id) => id !== studentId)
    return true
  }, 400)

// Pretends the other student answers after a short while
export const receiveReply = (conversationId) =>
  call(() => {
    const text = mockAutoReplies[Math.floor(Math.random() * mockAutoReplies.length)]
    db.conversations = db.conversations.map((c) =>
      c.id === conversationId
        ? {
            ...c,
            lastMessage: text,
            messages: [
              ...c.messages.map((m) => ({ ...m, seen: true })),
              { id: nextId++, from: 'them', text, time: clockTime(), seen: true }
            ]
          }
        : c
    )
    return copy(db.conversations)
  }, 1500)

export const resolveReport = (id, status) =>
  call(() => {
    db.reports = db.reports.map((r) => (r.id === id ? { ...r, status } : r))
    return copy(db.reports)
  }, 400)

export const getAdminOverview = () =>
  call(() =>
    copy({
      users: db.adminUsers,
      stats: db.adminStats,
      reports: db.reports,
      monthly: mockMonthlyStats
    })
  )
