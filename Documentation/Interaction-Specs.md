# Interaction Specifications & Micro-Interactions

## 1. Screen Inventory (13 Screens · 390 × 844 px)

| # | Screen | File | Primary Triggers & Transitions |
|---|---|---|---|
| 1 | Splash Screen | `pages/splash.html` | Auto-transition (~1.9s) or tap → Welcome (`Slide Right`) |
| 2 | Onboarding – Welcome | `pages/onboarding-welcome.html` | `Next` → Organize (`Slide Right`), `Skip` → Login (`Fade`) |
| 3 | Onboarding – Stay Organized | `pages/onboarding-organize.html` | `Back` → Welcome (`Slide Left`), `Next` → Progress (`Slide Right`), `Skip` → Login |
| 4 | Onboarding – Track Progress | `pages/onboarding-progress.html` | `Back` → Organize (`Slide Left`), `Get Started` → Login (`Fade`) |
| 5 | Login | `pages/login.html` | `Login` (validates → loading → Permission), `Forgot Password?` (modal), `Create Account` → Sign Up |
| 6 | Sign Up | `pages/signup.html` | Validates name/email/password → Permission, `Login` → Login |
| 7 | Notification Permission | `pages/permission.html` | `Allow Notifications` (granted banner) / `Maybe Later` (paused banner) → Home |
| 8 | Dashboard – Home | `pages/dashboard-home.html` | Checkbox toggle (updates progress ring), `+` FAB → Add Task, Bottom Nav tabs |
| 9 | Tasks Dashboard | `pages/dashboard-tasks.html` | `All / Pending / Completed` filters, delete task, empty state CTA |
| 10 | Insights Dashboard | `pages/dashboard-insights.html` | Interactive weekly productivity bars, stat tiles, daily activity bar |
| 11 | Profile & Drawer | `pages/profile.html` | Slide-in drawer, Settings toggles modal, Logout confirmation modal |
| 12 | Add New Task | `pages/add-task.html` | Required title validation, date picker, Low/Med/High priority, Save toast |
| 13 | Success & Error States | `pages/ui-states.html` | Interactive toast triggers, inline error states, permission & empty states |

---

## 2. Micro-Interaction Timing & Easing

- **Button Press:** `scale(0.97)` over `200ms` (`cubic-bezier(0.22, 1, 0.36, 1)`)
- **Onboarding Slide:** Horizontal translate `38px → 0` over `350ms`
- **Tab / Screen Fade:** Opacity + `6px` vertical settle over `280ms`
- **Modal Pop:** `scale(0.94) → scale(1)` + fade over `280ms`
- **Slide-in Drawer:** `translateX(-100%) → 0` over `280ms`
- **Task Checkbox:** Pop scale `0.8 → 1.16 → 1` over `260ms`
- **Toast Notification:** Slide up `14px → 0`, auto-dismiss after `2.6s`

