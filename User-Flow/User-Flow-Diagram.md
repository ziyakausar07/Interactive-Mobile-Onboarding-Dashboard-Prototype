# FlowDay — User Flow Diagram

```mermaid
flowchart TD
    A[1. Splash Screen] -->|Auto 1.9s / Tap| B[2. Onboarding: Welcome]
    B -->|Next| C[3. Onboarding: Stay Organized]
    B -->|Skip| E[5. Login]
    C -->|Back| B
    C -->|Next| D[4. Onboarding: Track Progress]
    C -->|Skip| E
    D -->|Back| C
    D -->|Get Started| E

    E -->|Create Account| F[6. Sign Up]
    F -->|Already have account| E
    E -->|Forgot Password| E1[Reset Password Modal]
    E -->|Invalid Credentials| E2[Error Alert Modal]
    E -->|Valid Login / Google| G[7. Notification Permission]
    F -->|Valid Sign Up| G

    G -->|Allow / Maybe Later| H[8. Dashboard: Home]

    H <-->|Bottom Nav| I[9. Tasks Dashboard]
    H <-->|Bottom Nav| J[10. Insights Dashboard]
    H <-->|Bottom Nav| K[11. Profile]

    H -->|FAB +| L[12. Add New Task Modal]
    I -->|Add New Task| L
    I -->|All tasks cleared| I1[Empty State CTA]
    I1 -->|Create First Task| L

    H -->|Menu / Avatar| M[Slide-in Navigation Drawer]
    K -->|Menu| M
    K -->|Settings| N[Settings Modal]
    K -->|Help & Support| O[13. UI States Gallery]
    M -->|Logout| P[Logout Confirmation Modal]
    K -->|Logout| P
    P -->|Confirm Logout| E
```

