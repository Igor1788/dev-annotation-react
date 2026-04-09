import {
  DevModeProvider,
  DevToggle,
  DevDrawer,
  DevAnnotation,
} from '../src'

export function App() {
  return (
    <DevModeProvider
      enabled={import.meta.env.DEV}
      persist={true}
      storageKey="example:devmode"
      onAnnotationOpen={(data) => console.log('[DevMode] Opened:', data)}
    >
      <div style={{ fontFamily: 'sans-serif', maxWidth: 800, margin: '0 auto', padding: 32 }}>
        <h1>dev-annotation-react — Example</h1>
        <p style={{ color: '#6B7280' }}>
          Toggle Dev Mode using the button in the bottom-right corner, then click
          the colored badges that appear on each section.
        </p>

        {/* REST example */}
        <DevAnnotation
          region="User List"
          screen="Dashboard"
          type="REST"
          method="GET"
          route="/api/users"
          payload='[{ "id": 1, "name": "Alice" }, { "id": 2, "name": "Bob" }]'
        >
          <section style={cardStyle}>
            <h2>Users</h2>
            <ul>
              <li>Alice</li>
              <li>Bob</li>
            </ul>
          </section>
        </DevAnnotation>

        {/* Socket example */}
        <DevAnnotation
          region="Live Feed"
          screen="Dashboard"
          type="SOCKET"
          method="WS"
          route="wss://api.example.com/feed"
          events={['feed:new', 'feed:update', 'feed:delete']}
        >
          <section style={cardStyle}>
            <h2>Live Feed</h2>
            <p>Connected — waiting for events…</p>
          </section>
        </DevAnnotation>

        {/* REST + Socket example */}
        <DevAnnotation
          region="Notifications"
          screen="Global"
          type="REST+SOCKET"
          method={['GET', 'WS']}
          route="/api/notifications"
          events={['notification:new', 'notification:read']}
          payload='{ "unread": 3 }'
        >
          <section style={cardStyle}>
            <h2>Notifications</h2>
            <p>3 unread</p>
          </section>
        </DevAnnotation>

        {/* BFF/Redis example */}
        <DevAnnotation
          region="Session Info"
          screen="Global"
          type="BFF/Redis"
          route="redis:session:{userId}"
          payload='{ "userId": "abc123", "role": "admin" }'
        >
          <section style={cardStyle}>
            <h2>Session</h2>
            <p>Logged in as <strong>admin</strong></p>
          </section>
        </DevAnnotation>
      </div>

      <DevToggle onToggle={(on) => console.log('[DevMode] toggled:', on)} />
      <DevDrawer />
    </DevModeProvider>
  )
}

const cardStyle: React.CSSProperties = {
  border: '1px solid #E5E7EB',
  borderRadius: 8,
  padding: '16px 20px',
  marginBottom: 16,
  backgroundColor: '#F9FAFB',
}
