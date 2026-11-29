(function () {
  const S = window.FlowState;
  const Screens = window.FlowScreens;
  const I = window.FlowIcons;

  const viewport = document.getElementById('screen-viewport');
  const bottomNav = document.getElementById('bottom-nav');
  const drawerBackdrop = document.getElementById('drawer-backdrop');
  const navDrawer = document.getElementById('nav-drawer');
  const modalBackdrop = document.getElementById('modal-backdrop');
  const modalContainer = document.getElementById('modal-container');
  const toastRegion = document.getElementById('toast-region');
  const statusBar = document.getElementById('status-bar');
  const mobileFrame = document.getElementById('mobile-frame');

  let splashTimer = null;

  function showToast(message, type = 'success') {
    const el = document.createElement('div');
    el.className = `toast-item ${type}`;
    el.innerHTML = `${type === 'error' || type === 'warning' ? I.alert : I.check} <span>${message}</span>`;
    toastRegion.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      el.style.transition = 'all 220ms ease';
      setTimeout(() => el.remove(), 240);
    }, 2600);
  }

  function navigate(screen, dir = 'fade') {
    if (splashTimer) {
      clearTimeout(splashTimer);
      splashTimer = null;
    }
    S.screen = screen;
    S.transitionDir = dir;
    S.drawerOpen = false;
    S.activeModal = null;
    render();
  }

  function render() {
    const isSplash = S.screen === 'splash';
    statusBar.classList.toggle('light-text', isSplash);
    mobileFrame.classList.toggle('splash-active', isSplash);

    let html = '';
    if (S.screen === 'splash') html = Screens.splash();
    else if (S.screen === 'onboarding-1') html = Screens.onboarding(1);
    else if (S.screen === 'onboarding-2') html = Screens.onboarding(2);
    else if (S.screen === 'onboarding-3') html = Screens.onboarding(3);
    else if (S.screen === 'login') html = Screens.login(S);
    else if (S.screen === 'permission') html = Screens.permission(S);
    else if (S.screen === 'home') html = Screens.home(S);
    else if (S.screen === 'tasks') html = Screens.tasks(S);
    else if (S.screen === 'insights') html = Screens.insights(S);
    else if (S.screen === 'profile') html = Screens.profile(S);

    viewport.innerHTML = `<div class="screen-enter-${S.transitionDir}" style="min-height:100%;">${html}</div>`;
    viewport.scrollTop = 0;

    // Bottom Nav visibility
    const showNav = ['home', 'tasks', 'insights', 'profile'].includes(S.screen);
    bottomNav.classList.toggle('hidden', !showNav);
    if (showNav) {
      bottomNav.innerHTML = Screens.bottomNav(S.screen);
    }

    // Drawer
    drawerBackdrop.classList.toggle('hidden', !S.drawerOpen);
    navDrawer.classList.toggle('hidden', !S.drawerOpen);
    if (S.drawerOpen) {
      navDrawer.innerHTML = Screens.drawer(S);
    }

    // Modal
    const hasModal = Boolean(S.activeModal);
    modalBackdrop.classList.toggle('hidden', !hasModal);
    modalContainer.classList.toggle('hidden', !hasModal);
    if (hasModal) {
      modalContainer.innerHTML = Screens.modal(S);
    } else {
      modalContainer.innerHTML = '';
    }

    // Sync left prototype panel active pill
    document.querySelectorAll('[data-jump]').forEach((btn) => {
      const target = btn.getAttribute('data-jump');
      const isActive =
        target === S.screen ||
        (target === 'add-task' && S.activeModal === 'add-task') ||
        (target === 'states' && S.activeModal === 'states-gallery');
      btn.classList.toggle('active', isActive);
    });

    // Splash auto-transition
    if (S.screen === 'splash' && !splashTimer) {
      splashTimer = setTimeout(() => {
        navigate('onboarding-1', 'slide-right');
      }, 1900);
    }
  }

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  // Global Click Delegation
  document.addEventListener('click', (e) => {
    const target = e.target.closest('[data-action], [data-jump], [data-priority]');
    if (!target) {
      if (e.target === modalBackdrop || e.target === modalContainer) {
        S.activeModal = null;
        render();
      }
      return;
    }

    // Priority button inside Add Task Modal
    if (target.hasAttribute('data-priority')) {
      const p = target.getAttribute('data-priority');
      document.getElementById('task-priority-input').value = p;
      document.querySelectorAll('#priority-selector .priority-option').forEach((btn) => {
        btn.className = 'priority-option';
      });
      target.classList.add(`selected-${p}`);
      return;
    }

    // Quick-jump panel buttons
    if (target.hasAttribute('data-jump')) {
      const jump = target.getAttribute('data-jump');
      if (jump === 'add-task') {
        if (!['home', 'tasks', 'insights', 'profile'].includes(S.screen)) S.screen = 'home';
        S.activeModal = 'add-task';
        render();
      } else if (jump === 'states') {
        if (!['home', 'tasks', 'insights', 'profile'].includes(S.screen)) S.screen = 'home';
        S.activeModal = 'states-gallery';
        render();
      } else {
        navigate(jump, 'fade');
      }
      return;
    }

    const action = target.getAttribute('data-action');
    switch (action) {
      case 'navigate':
        navigate(target.getAttribute('data-screen'), target.getAttribute('data-dir') || 'fade');
        break;

      case 'fill-demo':
        S.authMode = 'login';
        S.loginForm.email = 'alex@flowday.app';
        S.loginForm.password = 'flowday123';
        S.loginForm.errors = {};
        render();
        break;

      case 'toggle-password': {
        const form = S.authMode === 'signup' ? S.signupForm : S.loginForm;
        form.showPassword = !form.showPassword;
        render();
        break;
      }

      case 'switch-auth':
        S.authMode = target.getAttribute('data-mode');
        render();
        break;

      case 'google-login':
        showToast('Signed in with Google!', 'success');
        navigate('permission', 'fade');
        break;

      case 'allow-notifications':
        S.permissionStatus = 'granted';
        render();
        showToast('Notifications enabled!', 'success');
        setTimeout(() => {
          if (S.screen === 'permission') navigate('home', 'fade');
        }, 900);
        break;

      case 'deny-notifications':
        S.permissionStatus = 'denied';
        render();
        showToast('Notifications skipped. You can enable them later.', 'warning');
        setTimeout(() => {
          if (S.screen === 'permission') navigate('home', 'fade');
        }, 900);
        break;

      case 'toggle-task': {
        const id = Number(target.getAttribute('data-task-id'));
        const task = S.tasks.find((t) => t.id === id);
        if (task) {
          task.completed = !task.completed;
          render();
          if (task.completed) showToast('Task marked as completed!', 'success');
        }
        break;
      }

      case 'delete-task': {
        const id = Number(target.getAttribute('data-task-id'));
        S.tasks = S.tasks.filter((t) => t.id !== id);
        render();
        showToast('Task removed.', 'warning');
        break;
      }

      case 'set-filter':
        S.taskFilter = target.getAttribute('data-filter');
        render();
        break;

      case 'select-day':
        S.selectedDayIndex = Number(target.getAttribute('data-day'));
        render();
        break;

      case 'open-drawer':
        S.drawerOpen = true;
        render();
        break;

      case 'close-drawer':
        S.drawerOpen = false;
        render();
        break;

      case 'drawer-nav':
        navigate(target.getAttribute('data-screen'), 'fade');
        break;

      case 'drawer-modal':
        S.drawerOpen = false;
        S.activeModal = target.getAttribute('data-modal');
        render();
        break;

      case 'open-modal':
        S.activeModal = target.getAttribute('data-modal');
        render();
        break;

      case 'close-modal':
        S.activeModal = null;
        render();
        break;

      case 'confirm-logout':
        S.activeModal = null;
        S.loginForm.password = '';
        navigate('login', 'fade');
        showToast('Logged out successfully.', 'success');
        break;

      case 'toggle-setting': {
        const key = target.getAttribute('data-key');
        S.settings[key] = !S.settings[key];
        render();
        break;
      }

      case 'demo-toast':
        showToast(target.getAttribute('data-msg'), target.getAttribute('data-type'));
        break;
    }
  });

  // Backdrop click closes drawer
  drawerBackdrop.addEventListener('click', () => {
    S.drawerOpen = false;
    render();
  });

  // Form Input Sync (keeps controlled state on re-render)
  document.addEventListener('input', (e) => {
    if (e.target.closest('#auth-form')) {
      const form = S.authMode === 'signup' ? S.signupForm : S.loginForm;
      if (e.target.name in form) {
        form[e.target.name] = e.target.value;
      }
    }
  });

  document.addEventListener('change', (e) => {
    if (e.target.closest('#auth-form') && e.target.name === 'rememberMe') {
      S.loginForm.rememberMe = e.target.checked;
    }
  });

  // Form Submissions
  document.addEventListener('submit', (e) => {
    e.preventDefault();

    if (e.target.id === 'auth-form') {
      const isSignup = S.authMode === 'signup';
      const form = isSignup ? S.signupForm : S.loginForm;
      const errors = {};

      if (isSignup && !form.name.trim()) {
        errors.name = 'Full name is required.';
      }
      if (!form.email.trim()) {
        errors.email = 'Email address is required.';
      } else if (!validateEmail(form.email.trim())) {
        errors.email = 'Enter a valid email address.';
      }
      if (!form.password.trim()) {
        errors.password = 'Password is required.';
      } else if (form.password.length < 6) {
        errors.password = 'Password must be at least 6 characters.';
      }

      form.errors = errors;
      if (Object.keys(errors).length > 0) {
        render();
        return;
      }

      form.isLoading = true;
      render();

      setTimeout(() => {
        form.isLoading = false;
        if (!isSignup && (form.email.trim().toLowerCase() !== 'alex@flowday.app' || form.password !== 'flowday123')) {
          S.activeModal = 'invalid-creds';
          render();
          return;
        }
        if (isSignup) {
          S.user.name = form.name.trim();
          S.user.firstName = form.name.trim().split(' ')[0];
          S.user.email = form.email.trim();
          S.user.initials = S.user.name
            .split(' ')
            .map((p) => p[0])
            .join('')
            .slice(0, 2)
            .toUpperCase();
        }
        showToast('Login successful! Welcome back.', 'success');
        navigate('permission', 'fade');
      }, 650);
    }

    if (e.target.id === 'add-task-form') {
      const titleEl = document.getElementById('task-title-input');
      const errEl = document.getElementById('task-title-error');
      const title = titleEl.value.trim();

      if (!title) {
        titleEl.classList.add('is-invalid');
        errEl.classList.remove('hidden');
        return;
      }

      const desc = document.getElementById('task-desc-input').value.trim();
      const dateVal = document.getElementById('task-date-input').value;
      const priority = document.getElementById('task-priority-input').value;

      S.tasks.unshift({
        id: Date.now(),
        title,
        description: desc,
        date: dateVal || 'Today',
        priority,
        completed: false
      });

      S.activeModal = null;
      render();
      showToast('Task successfully created!', 'success');
    }

    if (e.target.id === 'forgot-form') {
      const emailEl = document.getElementById('forgot-email');
      const errEl = document.getElementById('forgot-error');
      if (!validateEmail(emailEl.value.trim())) {
        emailEl.classList.add('is-invalid');
        errEl.classList.remove('hidden');
        return;
      }
      S.activeModal = null;
      render();
      showToast('Password reset link sent!', 'success');
    }
  });

  // Prototype Panel Buttons
  document.getElementById('btn-reset-prototype').addEventListener('click', () => {
    S.permissionStatus = null;
    S.authMode = 'login';
    S.loginForm.errors = {};
    navigate('splash', 'fade');
  });

  document.getElementById('btn-clear-tasks').addEventListener('click', () => {
    S.tasks = [];
    navigate('tasks', 'fade');
    showToast('Tasks cleared to preview empty state.', 'warning');
  });

  render();
})();

