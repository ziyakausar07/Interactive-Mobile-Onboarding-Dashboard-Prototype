# FlowDay — Interactive Mobile Onboarding & Dashboard Prototype

**Project:** FlowDay — Smart Daily Planner & Productivity App  
**Frame Size:** `390 × 844 px` (Mobile)  
**Focus:** Micro-Interactions, Form Validation, Modal/Drawer Transitions & End-to-End Prototyping

---

## 🔗 Prototype & Demo Links

- **Figma Design File:** [Interactive Mobile Onboarding & Dashboard Prototype](https://www.figma.com/design/1a6xJRpfw5DVWXpJg2fB5K/Interactive-Mobile-Onboarding---Dashboard-Prototype?node-id=0-1&t=yiXs1owVQq6m0NoW-1)
- **Demo Recording (Video / GIF):** `Add your screen-recording / GIF here (Figma Present mode ▶ → Share prototype)`
- **Interactive Web Prototype:** Open [`index.html`](./index.html) or individual screens inside [`pages/`](./pages/)

---

## 📁 Folder Structure

```text
├── Documentation/
│   └── Interaction-Specs.md       # Screen-by-screen micro-interactions & validation specs
├── Figma/
│   └── Figma-Prototype-Setup.md   # Figma prototype wiring & export notes (.fig file goes here)
├── Screenshots/                   # All 13 rendered mobile screen PNGs
├── User-Flow/
│   └── User-Flow-Diagram.md       # End-to-end Mermaid user flow & transition matrix
├── pages/                         # 13 standalone HTML screens
├── styles/                        # Design tokens, base layout & screen styles
├── js/                            # Interactive state, routing, validation & micro-interactions
├── index.html                     # Unified clickable 390×844 mobile prototype
└── README.md                      # Project overview, interaction paths & design rationale
```

---

## 🎨 Design System

| Token | Value | Usage |
|---|---|---|
| Primary Brand | `#5146E5` (Deep Indigo) | Primary CTAs, active tabs, progress ring, brand accents |
| Surface | `#FFFFFF` (White) | Cards, modals, mobile canvas |
| Soft Accent | `#F3F1FF` (Soft Lavender) | Illustration backdrops, secondary buttons, active nav pills |
| Background | `#F5F6FA` (Light Grey) | Dashboard canvas, input backgrounds |
| Text Primary | `#20243A` (Dark Navy) | Headings, task titles, high-contrast labels |
| Success | `#22B573` (Green) | Completed checkboxes, permission granted, success toasts |
| Error | `#E5484D` (Red) | Inline validation errors, invalid credentials, logout action |
| Typography | `Inter` & `Poppins` | Clean hierarchy with readable mobile sizing |
| Spacing & Radii | `8-point grid`, `16–24 px` | Consistent card padding, 44×44 px minimum touch targets |

---

## 🧭 User Interaction Paths

### 1. First-Time Onboarding Flow
`Splash` (auto-transition ~1.9s or tap) → `Welcome` (`Next` / `Skip`) → `Stay Organized` (`Back` / `Next`) → `Track Progress` (`Get Started`) → `Login`

### 2. Authentication & Validation Flow
- **Empty Fields:** Inline error messages + red border highlight (`#E5484D`).
- **Invalid Email:** Format validation error inline.
- **Wrong Password:** Triggers `Incorrect Password` alert modal.
- **Demo Credentials:** `alex@flowday.app` / `flowday123` (with one-tap Auto-fill) → loading spinner → success toast → `Notification Permission`.
- **Sign Up & Forgot Password:** `Create Account` switches to registration validation; `Forgot Password?` opens reset modal with email validation.

### 3. Notification Permission Flow
- **Allow Notifications:** Displays green granted banner + success toast → transitions to `Home Dashboard`.
- **Maybe Later:** Displays amber paused banner + warning toast → transitions to `Home Dashboard`.

### 4. Dashboard Navigation & Task Management
- **Bottom Navigation Bar:** Smooth switching between `Home`, `Tasks`, `Insights`, and `Profile`.
- **Quick Add (`+` FAB / Add New Task):** Opens `Add New Task` modal with required-title validation, date picker, and Low/Medium/High priority selector.
- **Task Completion:** Animated checkbox pop + strikethrough + live circular progress ring update + completion toast.
- **Filter Tabs & Empty State:** `All`, `Pending`, and `Completed` filters; clearing tasks or empty filters display `"No tasks here yet!"` with `"Create Your First Task"` CTA.

### 5. Navigation Drawer & Logout
- **Slide-in Drawer:** Opens from top-left menu/avatar with smooth left-edge slide (`280ms`), backdrop blur, and outside-tap dismiss.
- **Logout:** Opens confirmation modal (`Cancel` / `Logout`) → returns cleanly to `Login`.

---

## 💡 Interaction Design Rationale

- **200–350 ms Timing (`cubic-bezier(0.22, 1, 0.36, 1)`):** Standard interactions use crisp deceleration curves so transitions feel responsive without disorienting layout jumps.
- **Progressive Disclosure:** Onboarding introduces value in 3 focused steps with an escape hatch (`Skip`) for returning users.
- **Immediate Feedback:** Every form error, task toggle, permission choice, and modal action gives instant visual confirmation (inline errors, animated checkmarks, or slide-up toasts) so users never get stuck.
- **44 × 44 px Touch Targets:** All buttons, checkboxes, icon actions, and bottom nav items meet mobile accessibility tap-target guidelines.

---

## ✅ Acceptance Criteria Checklist

- [x] End-to-end journey from Splash → Onboarding → Login → Permission → Dashboard → Logout works without dead ends.
- [x] Smooth transitions between onboarding, tabs, modals, and slide-in drawer.
- [x] Empty, loading, error, and success states are clearly represented and interactive.
- [x] All 13 standalone screens and screenshots are organized for Figma prototyping and review.

