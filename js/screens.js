(function () {
  const I = window.FlowIcons;
  const Illus = window.FlowIllustrations;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderTaskCard(task) {
    const priorityLabel = task.priority.charAt(0).toUpperCase() + task.priority.slice(1);
    return `
      <div class="task-card ${task.completed ? 'is-completed' : ''}" data-task-id="${task.id}">
        <button
          class="task-check-btn"
          type="button"
          data-action="toggle-task"
          data-task-id="${task.id}"
          aria-label="${task.completed ? 'Mark task incomplete' : 'Mark task complete'}"
        >
          <span class="task-checkbox">${task.completed ? I.check : ''}</span>
        </button>
        <div class="task-body">
          <div class="task-title">${escapeHtml(task.title)}</div>
          ${task.description ? `<div class="task-desc">${escapeHtml(task.description)}</div>` : ''}
          <div class="task-meta">
            <span class="priority-badge priority-${task.priority}">${priorityLabel}</span>
            <span class="task-date">${escapeHtml(task.date)}</span>
          </div>
        </div>
        <button
          class="task-delete-btn"
          type="button"
          data-action="delete-task"
          data-task-id="${task.id}"
          aria-label="Delete task"
        >
          ${I.trash}
        </button>
      </div>
    `;
  }

  function renderTopBar(state, title, subtitle) {
    return `
      <div class="dash-topbar">
        <div class="dash-user-left">
          <button class="icon-btn" type="button" data-action="open-drawer" aria-label="Open navigation drawer">
            ${I.menu}
          </button>
          <div>
            <div class="dash-greeting-sub">${escapeHtml(subtitle)}</div>
            <div class="dash-greeting-title">${escapeHtml(title)}</div>
          </div>
        </div>
        <div class="dash-top-actions">
          <div class="notif-dot-wrap">
            <button class="icon-btn" type="button" data-action="open-modal" data-modal="notifications" aria-label="Notifications">
              ${I.bell}
            </button>
            <span class="notif-dot" aria-hidden="true"></span>
          </div>
          <button class="avatar-btn" type="button" data-action="navigate" data-screen="profile" aria-label="Open profile">
            ${escapeHtml(state.user.initials)}
          </button>
        </div>
      </div>
    `;
  }

  window.FlowScreens = {
    // Screen 1: Splash
    splash() {
      return `
        <div class="splash-screen" data-action="navigate" data-screen="onboarding-1" data-dir="slide-right">
          <div></div>
          <div class="splash-center">
            <div class="splash-logo-badge">${I.logo}</div>
            <h1 class="splash-title">FlowDay</h1>
            <p class="splash-tagline">Make Every Day Count.</p>
          </div>
          <div class="splash-loader">
            <div class="splash-dots" aria-label="Loading">
              <span></span><span></span><span></span>
            </div>
            <span class="splash-tap-hint">Starting your workspace…</span>
          </div>
        </div>
      `;
    },

    // Screens 2–4: Onboarding
    onboarding(step) {
      const configs = {
        1: {
          illus: Illus.welcome,
          title: 'Plan Your Day, Your Way.',
          desc: 'Organize your daily priorities in seconds and keep every commitment crystal clear.',
          nextScreen: 'onboarding-2',
          nextLabel: 'Next',
          backScreen: null
        },
        2: {
          illus: Illus.organize,
          title: 'Stay Organized & Focused.',
          desc: 'Group tasks by priority, set smart reminders, and focus on what matters most right now.',
          nextScreen: 'onboarding-3',
          nextLabel: 'Next',
          backScreen: 'onboarding-1'
        },
        3: {
          illus: Illus.progress,
          title: 'Track Your Daily Progress.',
          desc: 'Visualize completed goals, build momentum, and celebrate every productive milestone.',
          nextScreen: 'login',
          nextLabel: 'Get Started',
          backScreen: 'onboarding-2'
        }
      };

      const cfg = configs[step];
      return `
        <div class="onboarding-screen">
          <div class="onboarding-top">
            <span class="onboarding-step-label">Step ${step} of 3</span>
            ${step < 3
          ? `<button class="btn-ghost" type="button" data-action="navigate" data-screen="login" data-dir="fade">Skip</button>`
          : `<span></span>`
        }
          </div>

          <div class="onboarding-illustration">${cfg.illus}</div>

          <div>
            <div class="onboarding-copy">
              <h1>${cfg.title}</h1>
              <p>${cfg.desc}</p>
            </div>

            <div class="onboarding-dots" aria-label="Onboarding progress">
              <span class="dot-indicator ${step === 1 ? 'active' : ''}"></span>
              <span class="dot-indicator ${step === 2 ? 'active' : ''}"></span>
              <span class="dot-indicator ${step === 3 ? 'active' : ''}"></span>
            </div>
          </div>

          <div class="onboarding-actions">
            ${cfg.backScreen
          ? `<button class="btn btn-secondary" type="button" data-action="navigate" data-screen="${cfg.backScreen}" data-dir="slide-left">Back</button>`
          : ''
        }
            <button class="btn btn-primary" type="button" data-action="navigate" data-screen="${cfg.nextScreen}" data-dir="${step === 3 ? 'fade' : 'slide-right'}">
              ${cfg.nextLabel}
            </button>
          </div>
        </div>
      `;
    },

    // Screen 5: Login / Sign Up
    login(state) {
      const isSignup = state.authMode === 'signup';
      const form = isSignup ? state.signupForm : state.loginForm;
      const errors = form.errors || {};

      return `
        <div class="auth-screen">
          <div class="auth-header">
            <div class="auth-badge">${I.logoSmall}</div>
            <h1>${isSignup ? 'Create Account' : 'Welcome Back!'}</h1>
            <p>${isSignup ? 'Start planning smarter with FlowDay in under a minute.' : 'Sign in to access your daily planner and progress.'}</p>
          </div>

          ${!isSignup
          ? `<div class="demo-autofill-chip">
                  <span>Demo: <strong>alex@flowday.app</strong> / <strong>flowday123</strong></span>
                  <button type="button" data-action="fill-demo">Auto-fill</button>
                </div>`
          : ''
        }

          <form class="form-stack" id="auth-form" novalidate>
            ${isSignup
          ? `
              <div class="field-group">
                <label class="field-label" for="auth-name">Full Name</label>
                <div class="input-wrap">
                  <span class="input-icon">${I.user}</span>
                  <input
                    id="auth-name"
                    name="name"
                    type="text"
                    class="input-control ${errors.name ? 'is-invalid' : ''}"
                    placeholder="Alex Morgan"
                    value="${escapeHtml(form.name)}"
                  />
                </div>
                ${errors.name ? `<div class="field-error">${I.alert} ${escapeHtml(errors.name)}</div>` : ''}
              </div>
              `
          : ''
        }

            <div class="field-group">
              <label class="field-label" for="auth-email">Email Address</label>
              <div class="input-wrap">
                <span class="input-icon">${I.mail}</span>
                <input
                  id="auth-email"
                  name="email"
                  type="email"
                  class="input-control ${errors.email ? 'is-invalid' : ''}"
                  placeholder="alex@flowday.app"
                  value="${escapeHtml(form.email)}"
                />
              </div>
              ${errors.email ? `<div class="field-error">${I.alert} ${escapeHtml(errors.email)}</div>` : ''}
            </div>

            <div class="field-group">
              <label class="field-label" for="auth-password">Password</label>
              <div class="input-wrap">
                <span class="input-icon">${I.lock}</span>
                <input
                  id="auth-password"
                  name="password"
                  type="${form.showPassword ? 'text' : 'password'}"
                  class="input-control has-right-btn ${errors.password ? 'is-invalid' : ''}"
                  placeholder="Enter your password"
                  value="${escapeHtml(form.password)}"
                />
                <button
                  type="button"
                  class="input-right-btn"
                  data-action="toggle-password"
                  aria-label="${form.showPassword ? 'Hide password' : 'Show password'}"
                >
                  ${form.showPassword ? I.eyeOff : I.eye}
                </button>
              </div>
              ${errors.password ? `<div class="field-error">${I.alert} ${escapeHtml(errors.password)}</div>` : ''}
            </div>

            ${!isSignup
          ? `
              <div class="auth-row">
                <label class="checkbox-label">
                  <input type="checkbox" name="rememberMe" ${form.rememberMe ? 'checked' : ''} />
                  <span>Remember Me</span>
                </label>
                <button class="text-link" type="button" data-action="open-modal" data-modal="forgot-password">
                  Forgot Password?
                </button>
              </div>
              `
          : ''
        }

            <button class="btn btn-primary btn-full" type="submit" ${form.isLoading ? 'disabled' : ''}>
              ${form.isLoading ? '<span class="spinner"></span> Signing in…' : isSignup ? 'Create Account' : 'Login'}
            </button>
          </form>

          <div class="divider-line">or continue with</div>

          <button class="btn btn-outline btn-full" type="button" data-action="google-login">
            ${I.google}
            <span>Continue with Google</span>
          </button>

          <div class="auth-footer">
            ${isSignup
          ? `Already have an account? <button class="text-link" type="button" data-action="switch-auth" data-mode="login">Login</button>`
          : `New to FlowDay? <button class="text-link" type="button" data-action="switch-auth" data-mode="signup">Create Account</button>`
        }
          </div>
        </div>
      `;
    },

    // Screen 6: Permission Request
    permission(state) {
      const status = state.permissionStatus;
      return `
        <div class="permission-screen">
          <div class="permission-card">
            ${Illus.bell}
            <h1>Stay Updated!</h1>
            <p>Receive reminders about your tasks and important activities.</p>

            ${status === 'granted'
          ? `<div class="permission-status-banner granted">
                    ${I.check} Notifications enabled! You'll get timely daily reminders.
                  </div>`
          : ''
        }

            ${status === 'denied'
          ? `<div class="permission-status-banner denied">
                    ${I.alert} Notifications paused. You can enable them anytime in Settings.
                  </div>`
          : ''
        }

            <button class="btn btn-primary btn-full" type="button" data-action="allow-notifications">
              Allow Notifications
            </button>
            <button class="btn btn-ghost btn-full" type="button" data-action="deny-notifications">
              Maybe Later
            </button>
            ${status
          ? `<button class="btn btn-secondary btn-full" type="button" data-action="navigate" data-screen="home" data-dir="fade">
                    Continue to Dashboard
                  </button>`
          : ''
        }
          </div>
        </div>
      `;
    },

    // Screen 7: Dashboard – Home
    home(state) {
      const total = state.tasks.length;
      const done = state.tasks.filter((t) => t.completed).length;
      const pct = total ? Math.round((done / total) * 100) : 0;
      const radius = 32;
      const circ = 2 * Math.PI * radius;
      const offset = circ - (pct / 100) * circ;

      return `
        <div class="dashboard-screen">
          ${renderTopBar(state, `Good Morning, ${state.user.firstName}!`, 'Sunday, Nov 29')}

          <section class="progress-card" aria-label="Daily progress">
            <div class="progress-card-info">
              <span class="progress-pill">Today's Focus</span>
              <h2>${done} of ${total} tasks completed</h2>
              <p>${pct >= 75 ? 'Outstanding pace today!' : 'Keep going, you are building momentum.'}</p>
            </div>
            <div class="progress-ring-wrap">
              <svg width="78" height="78" viewBox="0 0 78 78">
                <circle cx="39" cy="39" r="${radius}" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="7"/>
                <circle
                  cx="39"
                  cy="39"
                  r="${radius}"
                  fill="none"
                  stroke="#FFFFFF"
                  stroke-width="7"
                  stroke-linecap="round"
                  stroke-dasharray="${circ.toFixed(2)}"
                  stroke-dashoffset="${offset.toFixed(2)}"
                  transform="rotate(-90 39 39)"
                  style="transition: stroke-dashoffset 400ms cubic-bezier(0.22, 1, 0.36, 1);"
                />
              </svg>
              <div class="progress-ring-text">${pct}%</div>
            </div>
          </section>

          <section>
            <div class="section-header" style="margin-bottom: 12px;">
              <h3>Today's Tasks</h3>
              <button class="text-link" type="button" data-action="navigate" data-screen="tasks">See all</button>
            </div>
            ${total === 0
          ? `<div class="empty-state">
                    ${Illus.empty}
                    <h4>No tasks here yet!</h4>
                    <p>Plan your day by adding your first priority.</p>
                    <button class="btn btn-primary" type="button" data-action="open-modal" data-modal="add-task">
                      Create Your First Task
                    </button>
                  </div>`
          : `<div class="task-list">
                    ${state.tasks.slice(0, 3).map(renderTaskCard).join('')}
                  </div>`
        }
          </section>

          <section class="surface-card">
            <div class="section-header">
              <h3>Weekly Productivity</h3>
              <button class="text-link" type="button" data-action="navigate" data-screen="insights">Details</button>
            </div>
            <div class="mini-bars">
              ${state.weeklyStats
          .map(
            (item, idx) => `
                  <div class="bar-col ${idx === state.selectedDayIndex ? 'active' : ''}" data-action="select-day" data-day="${idx}">
                    <div class="bar-track">
                      <div class="bar-fill" style="height: ${item.pct}%;"></div>
                    </div>
                    <span class="bar-day">${item.day}</span>
                  </div>
                `
          )
          .join('')}
            </div>
          </section>
        </div>
        <button class="fab-btn" type="button" data-action="open-modal" data-modal="add-task" aria-label="Quick Add Task">
          ${I.plus}
        </button>
      `;
    },

    // Screen 8: Tasks Dashboard
    tasks(state) {
      const filter = state.taskFilter;
      const filtered = state.tasks.filter((t) => {
        if (filter === 'pending') return !t.completed;
        if (filter === 'completed') return t.completed;
        return true;
      });

      const counts = {
        all: state.tasks.length,
        pending: state.tasks.filter((t) => !t.completed).length,
        completed: state.tasks.filter((t) => t.completed).length
      };

      return `
        <div class="dashboard-screen">
          ${renderTopBar(state, 'Tasks Dashboard', `${counts.pending} pending · ${counts.completed} done`)}

          <div class="filter-tabs" role="tablist" aria-label="Filter tasks">
            <button class="filter-tab ${filter === 'all' ? 'active' : ''}" type="button" data-action="set-filter" data-filter="all">
              All (${counts.all})
            </button>
            <button class="filter-tab ${filter === 'pending' ? 'active' : ''}" type="button" data-action="set-filter" data-filter="pending">
              Pending (${counts.pending})
            </button>
            <button class="filter-tab ${filter === 'completed' ? 'active' : ''}" type="button" data-action="set-filter" data-filter="completed">
              Completed (${counts.completed})
            </button>
          </div>

          <button class="btn btn-primary btn-full" type="button" data-action="open-modal" data-modal="add-task">
            ${I.plus}
            <span>Add New Task</span>
          </button>

          ${filtered.length === 0
          ? `<div class="empty-state">
                  ${Illus.empty}
                  <h4>No tasks here yet!</h4>
                  <p>${filter === 'completed' ? 'Complete a task to see your wins stack up.' : 'Your list is clear. Ready to plan something new?'}</p>
                  <button class="btn btn-primary" type="button" data-action="open-modal" data-modal="add-task">
                    Create Your First Task
                  </button>
                </div>`
          : `<div class="task-list">${filtered.map(renderTaskCard).join('')}</div>`
        }
        </div>
      `;
    },

    // Screen 9: Insights Dashboard
    insights(state) {
      const total = state.tasks.length;
      const completed = state.tasks.filter((t) => t.completed).length;
      const pct = total ? Math.round((completed / total) * 100) : 0;
      const selected = state.weeklyStats[state.selectedDayIndex];

      return `
        <div class="dashboard-screen">
          ${renderTopBar(state, 'Insights & Stats', 'Weekly Overview')}

          <div class="motivation-banner">
            <div class="motivation-icon">${I.sparkles}</div>
            <div>
              <div style="font-weight: 700; font-size: 14px; color: var(--color-navy);">You're making great progress!</div>
              <div style="font-size: 12px; color: var(--color-navy-muted); margin-top: 2px;">
                ${selected.day}: ${selected.done} tasks completed (${selected.pct}% goal)
              </div>
            </div>
          </div>

          <div class="stats-grid">
            <div class="stat-tile">
              <span class="stat-label">Completion Rate</span>
              <span class="stat-value">${pct}%</span>
              <span class="stat-delta">+12% vs last week</span>
            </div>
            <div class="stat-tile">
              <span class="stat-label">Tasks Done</span>
              <span class="stat-value">${completed + 34}</span>
              <span class="stat-delta">7-day streak active</span>
            </div>
            <div class="stat-tile">
              <span class="stat-label">Focus Hours</span>
              <span class="stat-value">18.5h</span>
              <span class="stat-delta">+2.4h deep work</span>
            </div>
            <div class="stat-tile">
              <span class="stat-label">On-Time Rate</span>
              <span class="stat-value">94%</span>
              <span class="stat-delta">Top 10% consistency</span>
            </div>
          </div>

          <section class="surface-card">
            <div class="section-header">
              <h3>Weekly Productivity Chart</h3>
              <span style="font-size: 12px; font-weight: 600; color: var(--color-indigo);">Tap a bar</span>
            </div>
            <div class="mini-bars">
              ${state.weeklyStats
          .map(
            (item, idx) => `
                  <div class="bar-col ${idx === state.selectedDayIndex ? 'active' : ''}" data-action="select-day" data-day="${idx}">
                    <div class="bar-track">
                      <div class="bar-fill" style="height: ${item.pct}%;"></div>
                    </div>
                    <span class="bar-day">${item.day}</span>
                  </div>
                `
          )
          .join('')}
            </div>
          </section>

          <section class="surface-card">
            <div class="section-header">
              <h3>Daily Activity Overview</h3>
              <span style="font-size: 12px; color: var(--color-navy-muted);">${completed}/${total} today</span>
            </div>
            <div style="height: 10px; border-radius: 99px; background: var(--color-grey-bg); overflow: hidden;">
              <div style="width: ${pct}%; height: 100%; background: var(--color-green); border-radius: 99px; transition: width 400ms var(--ease-standard);"></div>
            </div>
            <p style="font-size: 13px; color: var(--color-navy-muted);">
              ${total - completed} remaining task${total - completed === 1 ? '' : 's'} scheduled for today.
            </p>
          </section>
        </div>
      `;
    },

    // Screen 10: Profile & Menu
    profile(state) {
      return `
        <div class="dashboard-screen">
          ${renderTopBar(state, 'Profile', 'Account & Preferences')}

          <div class="profile-hero">
            <div class="profile-avatar-lg">${escapeHtml(state.user.initials)}</div>
            <div style="min-width: 0;">
              <div style="font-family: var(--font-display); font-weight: 700; font-size: 18px;">${escapeHtml(state.user.name)}</div>
              <div style="font-size: 13px; color: var(--color-navy-muted);">${escapeHtml(state.user.email)}</div>
              <div style="margin-top: 6px;">
                <span class="priority-badge priority-low">Pro Planner</span>
              </div>
            </div>
          </div>

          <div class="menu-list">
            <button class="menu-item" type="button" data-action="open-drawer">
              <span class="menu-item-left"><span class="menu-icon-box">${I.user}</span> My Profile & Drawer</span>
              ${I.chevronRight}
            </button>
            <button class="menu-item" type="button" data-action="navigate" data-screen="permission">
              <span class="menu-item-left"><span class="menu-icon-box">${I.bell}</span> Notifications</span>
              ${I.chevronRight}
            </button>
            <button class="menu-item" type="button" data-action="open-modal" data-modal="settings">
              <span class="menu-item-left"><span class="menu-icon-box">${I.settings}</span> Settings</span>
              ${I.chevronRight}
            </button>
            <button class="menu-item" type="button" data-action="open-modal" data-modal="states-gallery">
              <span class="menu-item-left"><span class="menu-icon-box">${I.help}</span> UI States & Help</span>
              ${I.chevronRight}
            </button>
            <button class="menu-item danger" type="button" data-action="open-modal" data-modal="logout">
              <span class="menu-item-left"><span class="menu-icon-box">${I.logout}</span> Logout</span>
              ${I.chevronRight}
            </button>
          </div>
        </div>
      `;
    },

    bottomNav(screen) {
      const items = [
        { id: 'home', label: 'Home', icon: I.home },
        { id: 'tasks', label: 'Tasks', icon: I.tasks },
        { id: 'insights', label: 'Insights', icon: I.insights },
        { id: 'profile', label: 'Profile', icon: I.profile }
      ];
      return items
        .map(
          (item) => `
          <button class="nav-tab ${screen === item.id ? 'active' : ''}" type="button" data-action="navigate" data-screen="${item.id}" data-dir="fade">
            ${item.icon}
            <span>${item.label}</span>
          </button>
        `
        )
        .join('');
    },

    drawer(state) {
      return `
        <div style="display:flex; align-items:center; justify-content:space-between;">
          <div style="display:flex; align-items:center; gap:10px;">
            ${I.logoSmall}
            <strong style="font-family:var(--font-display); font-size:17px;">FlowDay</strong>
          </div>
          <button class="icon-btn" type="button" data-action="close-drawer" aria-label="Close drawer">${I.close}</button>
        </div>

        <div class="profile-hero" style="padding:14px; background:var(--color-grey-bg);">
          <div class="profile-avatar-lg" style="width:48px; height:48px; font-size:16px; border-radius:14px;">${escapeHtml(state.user.initials)}</div>
          <div>
            <div style="font-weight:700; font-size:14px;">${escapeHtml(state.user.name)}</div>
            <div style="font-size:12px; color:var(--color-navy-muted);">${escapeHtml(state.user.email)}</div>
          </div>
        </div>

        <div style="display:flex; flex-direction:column; gap:4px; flex:1;">
          <button class="menu-item" type="button" data-action="drawer-nav" data-screen="profile">
            <span class="menu-item-left"><span class="menu-icon-box">${I.user}</span> My Profile</span>
          </button>
          <button class="menu-item" type="button" data-action="drawer-nav" data-screen="permission">
            <span class="menu-item-left"><span class="menu-icon-box">${I.bell}</span> Notifications</span>
          </button>
          <button class="menu-item" type="button" data-action="drawer-modal" data-modal="settings">
            <span class="menu-item-left"><span class="menu-icon-box">${I.settings}</span> Settings</span>
          </button>
          <button class="menu-item" type="button" data-action="drawer-modal" data-modal="states-gallery">
            <span class="menu-item-left"><span class="menu-icon-box">${I.help}</span> Help & UI States</span>
          </button>
          <div style="margin-top:auto;">
            <button class="menu-item danger" style="width:100%;" type="button" data-action="drawer-modal" data-modal="logout">
              <span class="menu-item-left"><span class="menu-icon-box">${I.logout}</span> Logout</span>
            </button>
          </div>
        </div>
      `;
    },

    modal(state) {
      switch (state.activeModal) {
        case 'add-task':
          return `
            <div class="modal-card">
              <div class="modal-header">
                <h3>Add New Task</h3>
                <button class="icon-btn" type="button" data-action="close-modal" aria-label="Close modal">${I.close}</button>
              </div>
              <form class="form-stack" id="add-task-form" novalidate>
                <div class="field-group">
                  <label class="field-label" for="task-title-input">Task Title *</label>
                  <input id="task-title-input" name="title" type="text" class="input-control no-left-icon" placeholder="e.g. Review design system" />
                  <div class="field-error hidden" id="task-title-error">${I.alert} Task title is required.</div>
                </div>
                <div class="field-group">
                  <label class="field-label" for="task-desc-input">Description</label>
                  <textarea id="task-desc-input" name="description" rows="2" class="input-control no-left-icon" placeholder="Optional notes or checklist details"></textarea>
                </div>
                <div class="field-group">
                  <label class="field-label" for="task-date-input">Date</label>
                  <input id="task-date-input" name="date" type="date" class="input-control no-left-icon" value="2026-11-29" />
                </div>
                <div class="field-group">
                  <span class="field-label">Priority</span>
                  <div class="priority-selector" id="priority-selector">
                    <button type="button" class="priority-option" data-priority="low">Low</button>
                    <button type="button" class="priority-option selected-medium" data-priority="medium">Medium</button>
                    <button type="button" class="priority-option" data-priority="high">High</button>
                  </div>
                  <input type="hidden" name="priority" id="task-priority-input" value="medium" />
                </div>
                <div style="display:flex; gap:10px; margin-top:4px;">
                  <button class="btn btn-secondary" style="flex:1;" type="button" data-action="close-modal">Cancel</button>
                  <button class="btn btn-primary" style="flex:1;" type="submit">Save Task</button>
                </div>
              </form>
            </div>
          `;

        case 'forgot-password':
          return `
            <div class="modal-card">
              <div class="modal-header">
                <h3>Reset Password</h3>
                <button class="icon-btn" type="button" data-action="close-modal" aria-label="Close modal">${I.close}</button>
              </div>
              <p style="font-size:13px; color:var(--color-navy-muted); line-height:1.5;">
                Enter your email address and we'll send you a reset link.
              </p>
              <form class="form-stack" id="forgot-form" novalidate>
                <div class="field-group">
                  <label class="field-label" for="forgot-email">Email</label>
                  <input id="forgot-email" name="email" type="email" class="input-control no-left-icon" placeholder="alex@flowday.app" />
                  <div class="field-error hidden" id="forgot-error">${I.alert} Please enter a valid email address.</div>
                </div>
                <div style="display:flex; gap:10px;">
                  <button class="btn btn-secondary" style="flex:1;" type="button" data-action="close-modal">Cancel</button>
                  <button class="btn btn-primary" style="flex:1;" type="submit">Send Link</button>
                </div>
              </form>
            </div>
          `;

        case 'invalid-creds':
          return `
            <div class="modal-card" style="text-align:center;">
              <div style="width:52px; height:52px; border-radius:16px; background:var(--color-error-soft); color:var(--color-error); display:grid; place-items:center; margin:0 auto;">
                ${I.alert}
              </div>
              <h3 style="font-family:var(--font-display); font-size:18px;">Incorrect Password</h3>
              <p style="font-size:13px; color:var(--color-navy-muted); line-height:1.5;">
                The email or password you entered doesn't match our records. Try <strong>alex@flowday.app</strong> / <strong>flowday123</strong>.
              </p>
              <button class="btn btn-primary btn-full" type="button" data-action="close-modal">Try Again</button>
            </div>
          `;

        case 'logout':
          return `
            <div class="modal-card" style="text-align:center;">
              <div style="width:52px; height:52px; border-radius:16px; background:var(--color-error-soft); color:var(--color-error); display:grid; place-items:center; margin:0 auto;">
                ${I.logout}
              </div>
              <h3 style="font-family:var(--font-display); font-size:18px;">Log Out of FlowDay?</h3>
              <p style="font-size:13px; color:var(--color-navy-muted); line-height:1.5;">
                Your tasks and progress are saved. You can sign back in anytime.
              </p>
              <div style="display:flex; gap:10px;">
                <button class="btn btn-secondary" style="flex:1;" type="button" data-action="close-modal">Cancel</button>
                <button class="btn btn-danger" style="flex:1;" type="button" data-action="confirm-logout">Logout</button>
              </div>
            </div>
          `;

        case 'settings':
          return `
            <div class="modal-card">
              <div class="modal-header">
                <h3>Settings</h3>
                <button class="icon-btn" type="button" data-action="close-modal" aria-label="Close modal">${I.close}</button>
              </div>
              <div style="display:flex; flex-direction:column; gap:12px;">
                <div class="auth-row">
                  <span style="font-size:14px; font-weight:600;">Daily Reminders</span>
                  <button type="button" class="toggle-switch ${state.settings.dailyReminders ? 'on' : ''}" data-action="toggle-setting" data-key="dailyReminders" aria-label="Toggle daily reminders">
                    <span class="toggle-knob"></span>
                  </button>
                </div>
                <div class="auth-row">
                  <span style="font-size:14px; font-weight:600;">Completion Sounds</span>
                  <button type="button" class="toggle-switch ${state.settings.soundEffects ? 'on' : ''}" data-action="toggle-setting" data-key="soundEffects" aria-label="Toggle sound effects">
                    <span class="toggle-knob"></span>
                  </button>
                </div>
              </div>
              <button class="btn btn-primary btn-full" type="button" data-action="close-modal">Done</button>
            </div>
          `;

        case 'notifications':
          return `
            <div class="modal-card">
              <div class="modal-header">
                <h3>Notifications</h3>
                <button class="icon-btn" type="button" data-action="close-modal" aria-label="Close modal">${I.close}</button>
              </div>
              <div style="display:flex; flex-direction:column; gap:10px;">
                <div style="padding:12px; border-radius:14px; background:var(--color-lavender); font-size:13px;">
                  <strong>Sprint demo deck</strong> is due today at 1:00 PM.
                </div>
                <div style="padding:12px; border-radius:14px; background:var(--color-grey-bg); font-size:13px;">
                  You reached a <strong>7-day productivity streak</strong>!
                </div>
              </div>
              <button class="btn btn-secondary btn-full" type="button" data-action="close-modal">Close</button>
            </div>
          `;

        case 'states-gallery':
          return `
            <div class="modal-card">
              <div class="modal-header">
                <h3>Success & Error States</h3>
                <button class="icon-btn" type="button" data-action="close-modal" aria-label="Close modal">${I.close}</button>
              </div>
              <p style="font-size:12px; color:var(--color-navy-muted);">Trigger any reusable Screen 12 UI state:</p>
              <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
                <button class="btn btn-secondary" style="font-size:12px;" type="button" data-action="demo-toast" data-type="success" data-msg="Login successful! Welcome back.">Login Success</button>
                <button class="btn btn-secondary" style="font-size:12px;" type="button" data-action="demo-toast" data-type="success" data-msg="Task successfully created!">Task Created</button>
                <button class="btn btn-secondary" style="font-size:12px;" type="button" data-action="demo-toast" data-type="success" data-msg="Task marked as completed!">Task Completed</button>
                <button class="btn btn-secondary" style="font-size:12px;" type="button" data-action="demo-toast" data-type="warning" data-msg="Notification permission denied.">Permission Denied</button>
                <button class="btn btn-outline" style="font-size:12px;" type="button" data-action="open-modal" data-modal="invalid-creds">Incorrect Password</button>
                <button class="btn btn-outline" style="font-size:12px;" type="button" data-action="open-modal" data-modal="logout">Logout Confirm</button>
              </div>
            </div>
          `;

        default:
          return '';
      }
    }
  };
})();
