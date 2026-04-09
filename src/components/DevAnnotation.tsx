import { useDevMode } from '../core/hooks'
import {
  DEFAULT_TYPE_COLORS,
  DEFAULT_METHOD_COLORS,
  normalizeMethods,
  mergeColors,
} from '../core/colors'
import type { DevAnnotationProps } from '../core/types'

export function DevAnnotation({
  children,
  className,
  region,
  screen,
  type,
  method,
  route,
  events,
  payload,
  typeColorMap,
  methodColorMap,
}: DevAnnotationProps) {
  const { devMode, setOpenAnnotation } = useDevMode()

  if (!devMode) {
    if (className) return <div className={className}>{children}</div>
    return <>{children}</>
  }

  const typeColors = mergeColors(DEFAULT_TYPE_COLORS, typeColorMap)
  const methodColors = mergeColors(DEFAULT_METHOD_COLORS, methodColorMap)
  const typeColor = typeColors[type]
  const methods = normalizeMethods(method)

  return (
    <div
      className={className}
      style={{
        position: 'relative',
        outline: `2px solid ${typeColor}`,
        outlineOffset: '-2px',
      }}
    >
      <button
        type="button"
        aria-label={`Dev annotation: ${type} ${methods.join(', ')} — ${region}`}
        onClick={(e) => {
          e.stopPropagation()
          setOpenAnnotation({ region, screen, type, method, route, events, payload })
        }}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          zIndex: 9998,
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: 0,
          color: '#fff',
          fontFamily: 'monospace',
          fontSize: 10,
          lineHeight: 1,
          userSelect: 'none',
          border: 'none',
          padding: 0,
          background: 'none',
          borderBottomRightRadius: 4,
          overflow: 'hidden',
        }}
      >
        <span style={{ backgroundColor: typeColor, padding: '2px 6px' }}>{type}</span>
        {methods.map((m) => (
          <span key={m} style={{ backgroundColor: methodColors[m], padding: '2px 6px' }}>
            {m}
          </span>
        ))}
      </button>
      {children}
    </div>
  )
}
