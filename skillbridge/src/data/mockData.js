// Temporary dummy data. Replace with real API calls once the
// Node/Express + MySQL backend is ready.
// (src/services/mockApi.js copies this data and serves it with a fake delay.)

export const SKILL_TYPES = [
  'Frontend', 'Backend', 'Database', 'Programming',
  'Design', 'Data Science', 'Language', 'Music'
]
export const SKILL_LEVELS = ['Beginner', 'Intermediate', 'Advanced']

export const mockUser = {
  id: 1,
  name: 'Aditi Sharma',
  rollNumber: 'CS21B045',
  collegeEmail: 'aditi.sharma@college.edu',
  branch: 'Computer Science',
  semester: 5,
  aboutMe: 'Frontend enthusiast, learning backend development.',
  profilePicture: 'https://placehold.co/150x150?text=Profile',
  teachSkills: [
    { id: 1, name: 'React.js', level: 'Advanced', category: 'Frontend' },
    { id: 2, name: 'UI Design', level: 'Intermediate', category: 'Design' },
    { id: 3, name: 'JavaScript', level: 'Advanced', category: 'Programming' }
  ],
  learnSkills: [
    { id: 1, name: 'Node.js', level: 'Beginner' },
    { id: 2, name: 'MySQL', level: 'Beginner' },
    { id: 3, name: 'Machine Learning', level: 'Beginner' }
  ],
  averageRating: 4.5,
  badges: [
    { id: 1, label: 'First Exchange Completed' },
    { id: 2, label: '5-Star Mentor' },
    { id: 3, label: 'Fast Responder' },
    { id: 4, label: 'Community Helper' }
  ]
}

export const mockReviews = [
  { id: 1, by: 'Karan Mehta', rating: 5, text: 'Explained React hooks really clearly. Great mentor!' },
  { id: 2, by: 'Rohan Verma', rating: 5, text: 'Patient and well prepared. Would exchange again.' },
  { id: 3, by: 'Simran Kaur', rating: 4, text: 'Good session on UI design basics.' }
]

export const mockActivity = [
  'Completed a React.js exchange with Rohan Verma',
  'Added a new skill: UI Design',
  'Received a 5-star review from Karan Mehta',
  'Became friends with Simran Kaur'
]

export const mockStudents = [
  { id: 2, name: 'Rohan Verma', email: 'rohan.verma@college.edu', branch: 'Information Technology', semester: 6, teaches: ['Node.js', 'Express.js'], rating: 4.7 },
  { id: 3, name: 'Simran Kaur', email: 'simran.kaur@college.edu', branch: 'Computer Science', semester: 4, teaches: ['MySQL', 'Data Structures'], rating: 4.2 },
  { id: 4, name: 'Karan Mehta', email: 'karan.mehta@college.edu', branch: 'Electronics', semester: 5, teaches: ['Python', 'Machine Learning'], rating: 4.9 },
  { id: 5, name: 'Priya Nair', email: 'priya.nair@college.edu', branch: 'Computer Science', semester: 3, teaches: ['Figma', 'Photoshop'], rating: 4.4 },
  { id: 6, name: 'Arjun Rao', email: 'arjun.rao@college.edu', branch: 'Mechanical', semester: 4, teaches: ['AutoCAD', 'Guitar'], rating: 4.0 },
  { id: 7, name: 'Neha Gupta', email: 'neha.gupta@college.edu', branch: 'Information Technology', semester: 6, teaches: ['Java', 'Spring Boot'], rating: 4.6 },
  { id: 8, name: 'Vikram Singh', email: 'vikram.singh@college.edu', branch: 'Computer Science', semester: 7, teaches: ['MongoDB', 'Docker'], rating: 4.3 },
  { id: 9, name: 'Ananya Iyer', email: 'ananya.iyer@college.edu', branch: 'Electronics', semester: 2, teaches: ['Spanish', 'Public Speaking'], rating: 4.8 },
  { id: 10, name: 'Manav Joshi', email: 'manav.joshi@college.edu', branch: 'Civil', semester: 5, teaches: ['Excel', 'Power BI'], rating: 3.9 },
  { id: 11, name: 'Ishita Bansal', email: 'ishita.bansal@college.edu', branch: 'Computer Science', semester: 3, teaches: ['HTML & CSS', 'Tailwind'], rating: 4.5 },
  { id: 12, name: 'Dev Malhotra', email: 'dev.malhotra@college.edu', branch: 'Information Technology', semester: 8, teaches: ['C++', 'Competitive Coding'], rating: 4.9 },
  { id: 13, name: 'Sneha Pillai', email: 'sneha.pillai@college.edu', branch: 'Computer Science', semester: 6, teaches: ['Data Analysis', 'Pandas'], rating: 4.1 },
  { id: 14, name: 'Yash Thakur', email: 'yash.thakur@college.edu', branch: 'Electronics', semester: 4, teaches: ['Arduino', 'Piano'], rating: 4.2 },
  { id: 15, name: 'Tanvi Kapoor', email: 'tanvi.kapoor@college.edu', branch: 'Computer Science', semester: 5, teaches: ['Git & GitHub', 'Linux'], rating: 4.6 }
]

export const mockNotifications = [
  { id: 1, text: 'Priya Nair sent you a friend request', read: false },
  { id: 2, text: 'Simran Kaur accepted your exchange request', read: false },
  { id: 3, text: 'Priya Nair wants to learn React.js from you', read: false },
  { id: 4, text: 'You received a new review from Karan Mehta', read: true },
  { id: 5, text: 'Rohan Verma sent you a message', read: true },
  { id: 6, text: 'You earned the badge "Fast Responder"', read: true },
  { id: 7, text: 'Dev Malhotra wants to learn JavaScript from you', read: false },
  { id: 8, text: 'Welcome to Skill Exchange! Complete your profile to get started', read: true }
]

export const mockFriends = [
  { id: 2, name: 'Rohan Verma', branch: 'Information Technology' },
  { id: 3, name: 'Simran Kaur', branch: 'Computer Science' },
  { id: 4, name: 'Karan Mehta', branch: 'Electronics' },
  { id: 11, name: 'Ishita Bansal', branch: 'Computer Science' }
]

export const mockFriendRequests = [
  { id: 5, name: 'Priya Nair', branch: 'Computer Science', semester: 3 },
  { id: 12, name: 'Dev Malhotra', branch: 'Information Technology', semester: 8 }
]

export const mockSuggestedStudents = [
  { id: 6, name: 'Arjun Rao', branch: 'Mechanical', semester: 4 },
  { id: 7, name: 'Neha Gupta', branch: 'Information Technology', semester: 6 },
  { id: 8, name: 'Vikram Singh', branch: 'Computer Science', semester: 7 },
  { id: 9, name: 'Ananya Iyer', branch: 'Electronics', semester: 2 },
  { id: 13, name: 'Sneha Pillai', branch: 'Computer Science', semester: 6 }
]

export const mockConversations = [
  {
    id: 1,
    name: 'Rohan Verma',
    lastMessage: 'Sure, let’s do Saturday 5 PM',
    messages: [
      { id: 1, from: 'them', text: 'Hey! Free this weekend for the Node session?', time: '10:02 AM', seen: true },
      { id: 2, from: 'me', text: 'Yes, Saturday works for me', time: '10:05 AM', seen: true },
      { id: 3, from: 'them', text: 'Sure, let’s do Saturday 5 PM', time: '10:06 AM', seen: false }
    ]
  },
  {
    id: 2,
    name: 'Simran Kaur',
    lastMessage: 'Thanks for the MySQL notes!',
    messages: [
      { id: 1, from: 'me', text: 'Sent you the MySQL joins notes', time: 'Yesterday', seen: true },
      { id: 2, from: 'them', text: 'Thanks for the MySQL notes!', time: 'Yesterday', seen: true }
    ]
  },
  {
    id: 3,
    name: 'Karan Mehta',
    lastMessage: 'Can we revise pandas next week?',
    messages: [
      { id: 1, from: 'them', text: 'Great session on Python today', time: 'Mon', seen: true },
      { id: 2, from: 'me', text: 'Glad it helped!', time: 'Mon', seen: true },
      { id: 3, from: 'them', text: 'Can we revise pandas next week?', time: 'Mon', seen: true }
    ]
  },
  {
    id: 4,
    name: 'Ishita Bansal',
    lastMessage: 'I will share the Figma file tonight',
    messages: [
      { id: 1, from: 'them', text: 'I will share the Figma file tonight', time: 'Sun', seen: true }
    ]
  }
]

export const mockExchanges = {
  incoming: [
    { id: 1, from: 'Priya Nair', skill: 'React.js', message: 'I want to build my portfolio in React.' },
    { id: 4, from: 'Dev Malhotra', skill: 'JavaScript', message: 'Need help with async/await.' },
    { id: 5, from: 'Neha Gupta', skill: 'UI Design', message: 'Can you teach me basic layouts?' }
  ],
  active: [
    { id: 2, with: 'Rohan Verma', skill: 'Node.js', role: 'Learning' },
    { id: 6, with: 'Ishita Bansal', skill: 'UI Design', role: 'Teaching' }
  ],
  completed: [
    { id: 3, with: 'Karan Mehta', skill: 'Python', role: 'Learning', reviewed: false },
    { id: 7, with: 'Simran Kaur', skill: 'MySQL', role: 'Learning', reviewed: true },
    { id: 8, with: 'Rohan Verma', skill: 'React.js', role: 'Teaching', reviewed: true }
  ],
  sent: [
    { id: 9, to: 'Sneha Pillai', skill: 'Pandas', offer: 'React.js', message: 'Would love to learn Pandas basics.', status: 'Pending' }
  ]
}

// skill listing used by Browse Skills (createdAt lets us sort by "Newest")
export const mockAllSkills = [
  { id: 1, name: 'React.js', category: 'Frontend', level: 'Advanced', teacher: 'Rohan Verma', teacherId: 2, createdAt: '2026-09-02' },
  { id: 2, name: 'Node.js', category: 'Backend', level: 'Intermediate', teacher: 'Rohan Verma', teacherId: 2, createdAt: '2026-09-10' },
  { id: 3, name: 'MySQL', category: 'Database', level: 'Advanced', teacher: 'Simran Kaur', teacherId: 3, createdAt: '2026-08-21' },
  { id: 4, name: 'Python', category: 'Programming', level: 'Advanced', teacher: 'Karan Mehta', teacherId: 4, createdAt: '2026-07-30' },
  { id: 5, name: 'Machine Learning', category: 'Data Science', level: 'Intermediate', teacher: 'Karan Mehta', teacherId: 4, createdAt: '2026-09-18' },
  { id: 6, name: 'Figma', category: 'Design', level: 'Intermediate', teacher: 'Priya Nair', teacherId: 5, createdAt: '2026-09-25' },
  { id: 7, name: 'Photoshop', category: 'Design', level: 'Beginner', teacher: 'Priya Nair', teacherId: 5, createdAt: '2026-08-05' },
  { id: 8, name: 'Guitar', category: 'Music', level: 'Beginner', teacher: 'Arjun Rao', teacherId: 6, createdAt: '2026-09-28' },
  { id: 9, name: 'Java', category: 'Programming', level: 'Advanced', teacher: 'Neha Gupta', teacherId: 7, createdAt: '2026-06-15' },
  { id: 10, name: 'Spring Boot', category: 'Backend', level: 'Intermediate', teacher: 'Neha Gupta', teacherId: 7, createdAt: '2026-07-12' },
  { id: 11, name: 'MongoDB', category: 'Database', level: 'Intermediate', teacher: 'Vikram Singh', teacherId: 8, createdAt: '2026-10-01' },
  { id: 12, name: 'Spanish', category: 'Language', level: 'Beginner', teacher: 'Ananya Iyer', teacherId: 9, createdAt: '2026-10-05' },
  { id: 13, name: 'Power BI', category: 'Data Science', level: 'Beginner', teacher: 'Manav Joshi', teacherId: 10, createdAt: '2026-08-28' },
  { id: 14, name: 'HTML & CSS', category: 'Frontend', level: 'Beginner', teacher: 'Ishita Bansal', teacherId: 11, createdAt: '2026-05-20' },
  { id: 15, name: 'Tailwind CSS', category: 'Frontend', level: 'Intermediate', teacher: 'Ishita Bansal', teacherId: 11, createdAt: '2026-10-09' },
  { id: 16, name: 'C++', category: 'Programming', level: 'Advanced', teacher: 'Dev Malhotra', teacherId: 12, createdAt: '2026-04-18' },
  { id: 17, name: 'Pandas', category: 'Data Science', level: 'Intermediate', teacher: 'Sneha Pillai', teacherId: 13, createdAt: '2026-09-14' },
  { id: 18, name: 'Piano', category: 'Music', level: 'Beginner', teacher: 'Yash Thakur', teacherId: 14, createdAt: '2026-10-12' },
  { id: 19, name: 'Git & GitHub', category: 'Programming', level: 'Beginner', teacher: 'Tanvi Kapoor', teacherId: 15, createdAt: '2026-10-15' },
  { id: 20, name: 'Public Speaking', category: 'Language', level: 'Intermediate', teacher: 'Ananya Iyer', teacherId: 9, createdAt: '2026-10-17' }
]

export const mockAdminUsers = [
  { id: 1, name: 'Aditi Sharma', email: 'aditi.sharma@college.edu', status: 'active' },
  { id: 2, name: 'Rohan Verma', email: 'rohan.verma@college.edu', status: 'active' },
  { id: 3, name: 'Simran Kaur', email: 'simran.kaur@college.edu', status: 'active' },
  { id: 4, name: 'Karan Mehta', email: 'karan.mehta@college.edu', status: 'active' },
  { id: 5, name: 'Priya Nair', email: 'priya.nair@college.edu', status: 'suspended' },
  { id: 6, name: 'Arjun Rao', email: 'arjun.rao@college.edu', status: 'active' },
  { id: 7, name: 'Neha Gupta', email: 'neha.gupta@college.edu', status: 'active' },
  { id: 8, name: 'Vikram Singh', email: 'vikram.singh@college.edu', status: 'active' },
  { id: 10, name: 'Manav Joshi', email: 'manav.joshi@college.edu', status: 'suspended' },
  { id: 12, name: 'Dev Malhotra', email: 'dev.malhotra@college.edu', status: 'active' }
]

export const mockAdminStats = {
  totalUsers: 128,
  activeExchanges: 34,
  completedExchanges: 210,
  reportsOpen: 3
}

export const mockReports = [
  { id: 1, reportedUser: 'Manav Joshi', reason: 'Did not show up for the agreed session', by: 'Simran Kaur', status: 'open' },
  { id: 2, reportedUser: 'Priya Nair', reason: 'Inappropriate language in chat', by: 'Rohan Verma', status: 'open' },
  { id: 3, reportedUser: 'Arjun Rao', reason: 'Fake skill level on profile', by: 'Neha Gupta', status: 'open' },
  { id: 4, reportedUser: 'Vikram Singh', reason: 'Spam messages', by: 'Karan Mehta', status: 'resolved' }
]

// numbers for the Statistics tab chart (exchanges completed per month)
export const mockMonthlyStats = [
  { month: 'Jul', exchanges: 12 },
  { month: 'Aug', exchanges: 25 },
  { month: 'Sep', exchanges: 38 },
  { month: 'Oct', exchanges: 52 },
  { month: 'Nov', exchanges: 47 },
  { month: 'Dec', exchanges: 36 }
]

export const mockAutoReplies = [
  'Sounds good to me!',
  'Sure, let us do it this weekend.',
  'Thanks, that helps a lot \u{1F60A}',
  'Can you share some notes before the session?',
  'Great, see you then!'
]
