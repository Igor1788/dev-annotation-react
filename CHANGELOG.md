# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0] - 2024-01-01

### Added

- `DevModeProvider` with support for uncontrolled and controlled modes
- `useDevMode` hook exposing `devMode`, `toggle`, `openAnnotation`, `setOpenAnnotation`
- `DevAnnotation` component — wraps UI regions with colored badge when dev mode is on
- `DevDrawer` component — side panel with full annotation details (region, screen, type, method, route, events, payload)
- `DevToggle` component — fixed-position button to toggle dev mode
- Persistence via `localStorage` with configurable `storageKey`
- ESC key and overlay click to close drawer
- Customizable color maps for `AnnotationType` and `MethodType`
- Exported types: `DevAnnotationData`, `AnnotationType`, `MethodType`
- Exported default color maps: `DEFAULT_TYPE_COLORS`, `DEFAULT_METHOD_COLORS`
- `aria-label`, `aria-pressed`, `role="dialog"`, `aria-modal` for basic accessibility
- Inline styles only — no CSS framework dependency
- Build: ESM + CJS + `.d.ts` via `tsup`
- Tests: Vitest + Testing Library covering toggle, persistence, drawer open/close, ESC key
