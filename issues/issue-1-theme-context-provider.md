# Issue #1: Create Theme Context Provider

## Description
Set up a React Context that manages the dark/light theme state across the application. The context should provide the current theme and a toggle function to switch between modes.

## Requirements
- Create a `ThemeContext` using React `useContext`
- Provide `theme` (light/dark) and `toggleTheme` function
- Persist theme preference to `localStorage`
- Load saved preference on app initialization
- Default to system preference if no saved preference exists

## Acceptance Criteria
- [ ] ThemeContext created with proper TypeScript types
- [ ] ThemeProvider wraps the app and provides state
- [ ] Theme persists across page reloads via localStorage
- [ ] Falls back to `prefers-color-scheme` media query on first visit
