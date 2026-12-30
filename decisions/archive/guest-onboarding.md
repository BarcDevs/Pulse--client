# Archived decisions — Guest Onboarding

## 30/12/2026 — Clean up leftover guest check-in duplication after the release

_archived 30/12/2026: superseded by "Guest check-in cleanup does not wait for release"_

**Decision:** Remove `useChosenScores` from the guest check-in form and the unused `initialScore` param of `useCheckInForm`, only after the current release is done. The two forms stay separate components.

**Why over alternatives:** Unpicked scores are now left empty by the form, so tracking chosen scores separately is redundant.

**Source:** Bar, 2026-12-30.
