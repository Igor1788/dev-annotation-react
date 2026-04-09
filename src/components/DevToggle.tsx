import { useDevMode } from '../core/hooks'
import type { DevToggleProps } from '../core/types'

const CODE_ICON = (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <polyline points="16 18 22 12 16 6" />
    <polyline points="8 6 2 12 8 18" />
  </svg>
)

export function DevToggle({ className, onToggle }: DevToggleProps) {
  const { devMode, toggle } = useDevMode()

  const handleClick = () => {
    toggle()
    onToggle?.(!devMode)
  }

  const baseStyle: React.CSSProperties = {
    position: 'fixed',
    bottom: 16,
    right: 16,
    zIndex: 9999,
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    padding: '8px 12px',
    borderRadius: 8,
    color: '#fff',
    fontSize: 12,
    fontWeight: 500,
    boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
    cursor: 'pointer',
    userSelect: 'none',
    border: 'none',
    transition: 'opacity 0.2s, background-color 0.2s',
    backgroundColor: devMode ? '#2563EB' : '#1F2937',
    opacity: devMode ? 1 : 0.7,
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      style={baseStyle}
      className={className}
      aria-label={devMode ? 'Desativar Dev Mode' : 'Ativar Dev Mode'}
      aria-pressed={devMode}
    >
      {CODE_ICON}
      {devMode ? 'Dev Mode' : 'Dev'}
    </button>
  )
}
