import { useEffect } from 'react'
import { useDevMode } from '../core/hooks'
import {
  DEFAULT_TYPE_COLORS,
  DEFAULT_METHOD_COLORS,
  normalizeMethods,
  mergeColors,
} from '../core/colors'
import type { DevAnnotationData, DevDrawerProps } from '../core/types'

const CLOSE_ICON = (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
)

export function DevDrawer({ className, typeColorMap, methodColorMap }: DevDrawerProps) {
  const { openAnnotation, setOpenAnnotation } = useDevMode()
  const open = openAnnotation !== null

  useEffect(() => {
    if (!open) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenAnnotation(null)
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [open, setOpenAnnotation])

  const typeColors = mergeColors(DEFAULT_TYPE_COLORS, typeColorMap)
  const methodColors = mergeColors(DEFAULT_METHOD_COLORS, methodColorMap)

  return (
    <>
      {/* Overlay */}
      <div
        data-testid="dev-drawer-overlay"
        onClick={() => setOpenAnnotation(null)}
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 10000,
          backgroundColor: 'rgba(0,0,0,0.4)',
          transition: 'opacity 0.2s',
          opacity: open ? 1 : 0,
          pointerEvents: open ? 'auto' : 'none',
        }}
      />

      {/* Drawer */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Anotação técnica"
        data-testid="dev-drawer"
        className={className}
        style={{
          position: 'fixed',
          top: 0,
          right: 0,
          zIndex: 10001,
          height: '100%',
          width: 420,
          backgroundColor: '#111827',
          color: '#F3F4F6',
          boxShadow: '-4px 0 24px rgba(0,0,0,0.4)',
          display: 'flex',
          flexDirection: 'column',
          transition: 'transform 0.2s',
          transform: open ? 'translateX(0)' : 'translateX(100%)',
        }}
      >
        {openAnnotation && (
          <DrawerContent
            data={openAnnotation}
            onClose={() => setOpenAnnotation(null)}
            typeColors={typeColors}
            methodColors={methodColors}
          />
        )}
      </div>
    </>
  )
}

interface DrawerContentProps {
  data: DevAnnotationData
  onClose: () => void
  typeColors: Record<string, string>
  methodColors: Record<string, string>
}

function DrawerContent({ data, onClose, typeColors, methodColors }: DrawerContentProps) {
  const typeColor = typeColors[data.type] ?? '#6B7280'
  const methods = normalizeMethods(data.method)

  return (
    <>
      {/* Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '16px 20px',
          borderBottom: '1px solid #374151',
        }}
      >
        <h2 style={{ margin: 0, fontSize: 14, fontWeight: 600, letterSpacing: '0.05em' }}>
          Anotação técnica
        </h2>
        <button
          onClick={onClose}
          aria-label="Fechar drawer"
          style={{
            background: 'none',
            border: 'none',
            color: '#F3F4F6',
            cursor: 'pointer',
            padding: 4,
            borderRadius: 4,
            display: 'flex',
            alignItems: 'center',
          }}
        >
          {CLOSE_ICON}
        </button>
      </div>

      {/* Body */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '20px', display: 'flex', flexDirection: 'column', gap: 20 }}>
        {/* Region / Screen */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <Row label="Região" value={data.region} />
          <Row label="Tela" value={data.screen} />
        </div>

        <Divider />

        {/* Badges */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          <Badge color={typeColor}>{data.type}</Badge>
          {methods.map((m) => (
            <Badge key={m} color={methodColors[m] ?? '#6B7280'}>{m}</Badge>
          ))}
        </div>

        {/* Route */}
        <Section title="Rota">
          <pre style={preStyle}>
            {methods.length > 0 ? methods.join(' · ') + ' ' : ''}
            {data.route}
          </pre>
        </Section>

        {/* Events */}
        {data.events && data.events.length > 0 && (
          <Section title="Eventos Socket.io">
            <div style={{ ...preStyle, display: 'flex', flexDirection: 'column', gap: 4 }}>
              {data.events.map((ev) => (
                <span key={ev} style={{ fontFamily: 'monospace', fontSize: 12, color: '#4ADE80' }}>
                  • {ev}
                </span>
              ))}
            </div>
          </Section>
        )}

        {/* Payload */}
        {data.payload && (
          <Section title="Payload / Resposta">
            <pre style={preStyle}>{data.payload}</pre>
          </Section>
        )}
      </div>
    </>
  )
}

const preStyle: React.CSSProperties = {
  margin: 0,
  borderRadius: 8,
  backgroundColor: '#030712',
  padding: '12px 16px',
  fontSize: 12,
  fontFamily: 'monospace',
  color: '#4ADE80',
  whiteSpace: 'pre-wrap',
  wordBreak: 'break-all',
  lineHeight: 1.6,
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ display: 'flex', gap: 12, fontSize: 14 }}>
      <span style={{ color: '#6B7280', width: 64, flexShrink: 0 }}>{label}</span>
      <span style={{ color: '#E5E7EB' }}>{value}</span>
    </div>
  )
}

function Badge({ children, color }: { children: React.ReactNode; color: string }) {
  return (
    <span
      style={{
        backgroundColor: color,
        color: '#fff',
        borderRadius: 4,
        padding: '4px 8px',
        fontSize: 12,
        fontWeight: 700,
      }}
    >
      {children}
    </span>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <h3
        style={{
          margin: 0,
          fontSize: 11,
          fontWeight: 500,
          color: '#9CA3AF',
          textTransform: 'uppercase',
          letterSpacing: '0.08em',
        }}
      >
        {title}
      </h3>
      {children}
    </div>
  )
}

function Divider() {
  return <div style={{ height: 1, backgroundColor: '#374151' }} />
}
