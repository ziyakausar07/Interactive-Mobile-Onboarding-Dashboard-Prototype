window.FlowState = {
  screen: 'splash', // splash | onboarding-1 | onboarding-2 | onboarding-3 | login | signup | permission | home | tasks | insights | profile
  transitionDir: 'fade',
  authMode: 'login',
  user: {
    name: 'Alex Morgan',
    firstName: 'Alex',
    email: 'alex@flowday.app',
    initials: 'AM'
  },
  loginForm: {
    email: '',
    password: '',
    rememberMe: true,
    showPassword: false,
    isLoading: false,
    errors: {}
  },
  signupForm: {
    name: '',
    email: '',
    password: '',
    showPassword: false,
    isLoading: false,
    errors: {}
  },
  permissionStatus: null, // null | 'granted' | 'denied'
  taskFilter: 'all', // all | pending | completed
  selectedDayIndex: 4, // Fri
  settings: {
    dailyReminders: true,
    soundEffects: true,
    compactCards: false
  },
  tasks: [
    {
      id: 1,
      title: 'Finalize Q4 product roadmap',
      description: 'Review milestones with design & engineering leads',
      date: 'Today · 10:30 AM',
      priority: 'high',
      completed: true
    },
    {
      id: 2,
      title: 'Prepare sprint demo deck',
      description: 'Add updated FlowDay prototype screenshots',
      date: 'Today · 1:00 PM',
      priority: 'medium',
      completed: false
    },
    {
      id: 3,
      title: '30-minute deep focus walk',
      description: 'Step away from screens and recharge',
      date: 'Today · 4:30 PM',
      priority: 'low',
      completed: false
    },
    {
      id: 4,
      title: 'Send weekly stakeholder update',
      description: 'Summarize completed tasks and next week goals',
      date: 'Today · 6:00 PM',
      priority: 'medium',
      completed: true
    }
  ],
  weeklyStats: [
    { day: 'Mon', pct: 62, done: 5 },
    { day: 'Tue', pct: 78, done: 7 },
    { day: 'Wed', pct: 54, done: 4 },
    { day: 'Thu', pct: 88, done: 8 },
    { day: 'Fri', pct: 72, done: 6 },
    { day: 'Sat', pct: 45, done: 3 },
    { day: 'Sun', pct: 68, done: 5 }
  ],
  drawerOpen: false,
  activeModal: null // null | 'add-task' | 'forgot-password' | 'invalid-creds' | 'logout' | 'settings' | 'notifications' | 'states-gallery'
};

