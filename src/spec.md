# Specification

## Summary
**Goal:** Remove the quiz question editor from the app while keeping and using the existing quiz questions (including any previously user-entered questions) as a fixed set.

**Planned changes:**
- Remove the “quiz-builder” step from the app flow so users can no longer add, edit, or delete quiz questions in the UI.
- Update the step progression so submitting the details form goes directly to the quiz step.
- Load the quiz question list from browser storage when present; otherwise use the current default questions in code, and use that fixed list for quiz answering and certificate “Quiz Responses”.

**User-visible outcome:** Users can no longer access any quiz question editing UI, and the quiz uses the existing saved questions (if any) or the built-in default questions automatically.
