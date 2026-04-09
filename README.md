# dev-annotation-react

Visual dev-mode annotations for React apps — overlay API routes, socket events and payloads directly on your UI during development.

![dev mode off → on toggle, colored outlines appear on annotated regions]

---

## Overview

`dev-annotation-react` lets you annotate regions of your UI with technical metadata (REST routes, socket events, payloads). When dev mode is toggled on, each annotated region shows a colored badge. Clicking it opens a side drawer with full details.

**Zero runtime cost in production** — just pass `enabled={import.meta.env.DEV}` and the components become transparent wrappers.

---

## Installation

```bash
npm install dev-annotation-react
# or
pnpm add dev-annotation-react
# or
yarn add dev-annotation-react
```

### Peer dependencies

Make sure `react` and `react-dom` are installed (≥ 17):

```bash
npm install react react-dom
```

---

## Quick Start

```tsx
// main.tsx / App.tsx
import { DevModeProvider, DevToggle, DevDrawer } from 'dev-annotation-react'

export function App() {
  return (
    <DevModeProvider enabled={import.meta.env.DEV}>
      <MyApp />
      <DevToggle />
      <DevDrawer />
    </DevModeProvider>
  )
}
```

```tsx
// SomeComponent.tsx
import { DevAnnotation } from 'dev-annotation-react'

export function UserList() {
  return (
    <DevAnnotation
      region="User List"
      screen="Dashboard"
      type="REST"
      method="GET"
      route="/api/users"
    >
      <ul>{/* ... */}</ul>
    </DevAnnotation>
  )
}
```

---

## Complete Example

```tsx
import {
  DevModeProvider,
  DevToggle,
  DevDrawer,
  DevAnnotation,
} from 'dev-annotation-react'

export function App() {
  return (
    <DevModeProvider
      enabled={import.meta.env.DEV}
      persist={true}
      storageKey="myapp:devmode"
      onAnnotationOpen={(data) => console.log('Opened:', data)}
    >
      <main>
        {/* REST example */}
        <DevAnnotation
          region="Product List"
          screen="Catalog"
          type="REST"
          method="GET"
          route="/api/products"
          payload='[{ "id": 1, "name": "Widget" }]'
        >
          <ProductList />
        </DevAnnotation>

        {/* Socket example */}
        <DevAnnotation
          region="Live Chat"
          screen="Support"
          type="SOCKET"
          method="WS"
          route="wss://api.example.com/chat"
          events={['chat:join', 'chat:message', 'chat:leave']}
        >
          <LiveChat />
        </DevAnnotation>

        {/* REST + Socket */}
        <DevAnnotation
          region="Notifications"
          screen="Global"
          type="REST+SOCKET"
          method={['GET', 'WS']}
          route="/api/notifications"
          events={['notification:new']}
        >
          <NotificationBell />
        </DevAnnotation>
      </main>

      {/* Always render these at the root */}
      <DevToggle onToggle={(active) => console.log('Dev mode:', active)} />
      <DevDrawer />
    </DevModeProvider>
  )
}
```

---

## Controlled Mode

```tsx
const [devMode, setDevMode] = useState(false)

<DevModeProvider value={devMode} onChange={setDevMode}>
  ...
</DevModeProvider>
```

---

## Custom Colors

```tsx
import { DevAnnotation, DevDrawer, DEFAULT_TYPE_COLORS } from 'dev-annotation-react'

const myTypeColors = {
  ...DEFAULT_TYPE_COLORS,
  REST: '#FF0080',       // override REST color
  'BFF/Redis': '#FACC15',
}

// Pass to both DevAnnotation and DevDrawer for consistency
<DevAnnotation typeColorMap={myTypeColors} {...props}>
  ...
</DevAnnotation>

<DevDrawer typeColorMap={myTypeColors} />
```

---

## API Reference

### `<DevModeProvider>`

Wrap your app with this. Provides context to all other components.

| Prop | Type | Default | Description |
|---|---|---|---|
| `enabled` | `boolean` | `true` | Master switch. Set to `import.meta.env.DEV` in production. |
| `persist` | `boolean` | `true` | Persist toggle state in `localStorage`. |
| `storageKey` | `string` | `'devMode'` | `localStorage` key used for persistence. |
| `defaultDevMode` | `boolean` | `false` | Initial state when no persisted value exists. |
| `value` | `boolean` | — | Controlled mode: external value. |
| `onChange` | `(next: boolean) => void` | — | Controlled mode: called on toggle. |
| `onAnnotationOpen` | `(data: DevAnnotationData) => void` | — | Called every time an annotation is opened. |

---

### `<DevAnnotation>`

Wraps a UI region with a clickable badge when dev mode is on.

| Prop | Type | Required | Description |
|---|---|---|---|
| `region` | `string` | ✅ | Label for the UI region (e.g. `"Header"`) |
| `screen` | `string` | ✅ | Screen/page name (e.g. `"Dashboard"`) |
| `type` | `AnnotationType` | ✅ | Integration type — see types below |
| `method` | `MethodType \| MethodType[]` | — | HTTP/WS method(s) |
| `route` | `string` | ✅ | API route or socket URL |
| `events` | `string[]` | — | Socket.io event names |
| `payload` | `string` | — | Example payload or response (shown as-is) |
| `className` | `string` | — | Applied to the wrapper `div` |
| `typeColorMap` | `Partial<Record<AnnotationType, string>>` | — | Override badge colors by type |
| `methodColorMap` | `Partial<Record<MethodType, string>>` | — | Override badge colors by method |

---

### `<DevDrawer>`

Side panel that shows annotation details. Render once at the root.

| Prop | Type | Description |
|---|---|---|
| `className` | `string` | Applied to the drawer container |
| `typeColorMap` | `Partial<Record<AnnotationType, string>>` | Override colors by type |
| `methodColorMap` | `Partial<Record<MethodType, string>>` | Override colors by method |

**Keyboard:** `ESC` closes the drawer.  
**Mouse:** clicking the overlay closes the drawer.

---

### `<DevToggle>`

Fixed-position button (bottom-right) to toggle dev mode.

| Prop | Type | Description |
|---|---|---|
| `className` | `string` | Replaces the default inline styles with your class |
| `onToggle` | `(active: boolean) => void` | Called after toggle with the new state |

---

### `useDevMode()`

```ts
const { devMode, toggle, openAnnotation, setOpenAnnotation } = useDevMode()
```

| Field | Type | Description |
|---|---|---|
| `devMode` | `boolean` | Current dev mode state |
| `toggle` | `() => void` | Toggle dev mode |
| `openAnnotation` | `DevAnnotationData \| null` | Currently open annotation |
| `setOpenAnnotation` | `(data \| null) => void` | Manually open/close drawer |

---

## Types

```ts
type AnnotationType =
  | 'REST'
  | 'SOCKET'
  | 'SOCKET emit'
  | 'REST+SOCKET'
  | 'BFF/Redis'
  | 'REST (lazy)'

type MethodType = 'GET' | 'POST' | 'PATCH' | 'DELETE' | 'WS'

interface DevAnnotationData {
  region: string
  screen: string
  type: AnnotationType
  method?: MethodType | MethodType[]
  route: string
  events?: string[]
  payload?: string
}
```

---

## Default Colors

```ts
// Types
REST        → #3B82F6  (blue)
SOCKET      → #22C55E  (green)
SOCKET emit → #15803D  (dark green)
REST+SOCKET → #F97316  (orange)
BFF/Redis   → #A855F7  (purple)
REST (lazy) → #06B6D4  (cyan)

// Methods
GET    → #22C55E  (green)
POST   → #3B82F6  (blue)
PATCH  → #EAB308  (yellow)
DELETE → #EF4444  (red)
WS     → #A855F7  (purple)
```

---

## Production Notes

- Always pass `enabled={import.meta.env.DEV}` (Vite) or `enabled={process.env.NODE_ENV === 'development'}` (CRA/Next)
- When `enabled={false}`, `DevAnnotation` is a transparent wrapper — **zero overhead**
- The package has `"sideEffects": false`, so tree-shaking removes it entirely in production builds when `enabled` is statically false
- Do not ship real payload data in production — use `enabled` to guard it

---

## Styling

The package uses **inline styles only** — no CSS files, no Tailwind, no CSS Modules. This means it works with any styling setup out of the box.

If you want to override the `DevToggle` position or appearance, use the `className` prop and your own styles.

---

## Troubleshooting

**`useDevMode must be used within <DevModeProvider>`**  
→ Make sure `DevModeProvider` wraps the component calling `useDevMode`.

**Drawer not closing on ESC**  
→ Check that nothing else in your app is calling `e.stopPropagation()` on `keydown`.

**Annotations not showing**  
→ Check that `devMode` is `true` via `useDevMode()`, and that `enabled` is not `false` on the provider.

**Colors not updating in drawer after customizing `DevAnnotation`**  
→ Pass the same `typeColorMap`/`methodColorMap` to both `<DevAnnotation>` and `<DevDrawer>`.

---

## How to Publish to npm

```bash
# 1. Build
cd packages/dev-annotation-react
npm run build

# 2. Check what will be published
npm pack --dry-run

# 3. Login
npm login

# 4. Publish
npm publish --access public

# For scoped packages (e.g. @yourorg/dev-annotation-react):
# Update "name" in package.json first, then:
npm publish --access public
```

To publish a new version:
```bash
# Bump version
npm version patch   # 0.1.0 → 0.1.1
npm version minor   # 0.1.0 → 0.2.0
npm version major   # 0.1.0 → 1.0.0

npm publish --access public
```
