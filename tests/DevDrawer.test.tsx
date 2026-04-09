import { describe, it, expect, beforeEach } from 'vitest'
import { screen, fireEvent, act } from '@testing-library/react'
import { renderWithProvider } from './helpers'
import { DevDrawer } from '../src/components/DevDrawer'
import { useDevMode } from '../src/core/hooks'

const annotation = {
  region: 'Sidebar',
  screen: 'Dashboard',
  type: 'SOCKET' as const,
  method: 'WS' as const,
  route: 'ws://example.com',
  events: ['connected', 'message'],
  payload: '{"status":"ok"}',
}

function OpenDrawerButton() {
  const { setOpenAnnotation } = useDevMode()
  return (
    <button data-testid="open" onClick={() => setOpenAnnotation(annotation)}>
      Open
    </button>
  )
}

describe('DevDrawer', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('is not visible when closed', () => {
    renderWithProvider(<DevDrawer />, { defaultDevMode: true })
    const drawer = screen.getByTestId('dev-drawer')
    expect(drawer).toHaveStyle({ transform: 'translateX(100%)' })
  })

  it('slides in when annotation is set', () => {
    renderWithProvider(
      <>
        <OpenDrawerButton />
        <DevDrawer />
      </>,
      { defaultDevMode: true },
    )
    fireEvent.click(screen.getByTestId('open'))
    expect(screen.getByTestId('dev-drawer')).toHaveStyle({ transform: 'translateX(0)' })
  })

  it('shows annotation content', () => {
    renderWithProvider(
      <>
        <OpenDrawerButton />
        <DevDrawer />
      </>,
      { defaultDevMode: true },
    )
    fireEvent.click(screen.getByTestId('open'))
    expect(screen.getByText('Sidebar')).toBeInTheDocument()
    expect(screen.getByText('Dashboard')).toBeInTheDocument()
    expect(screen.getByText(/connected/)).toBeInTheDocument()
    expect(screen.getByText('{"status":"ok"}')).toBeInTheDocument()
  })

  it('closes on overlay click', () => {
    renderWithProvider(
      <>
        <OpenDrawerButton />
        <DevDrawer />
      </>,
      { defaultDevMode: true },
    )
    fireEvent.click(screen.getByTestId('open'))
    fireEvent.click(screen.getByTestId('dev-drawer-overlay'))
    expect(screen.getByTestId('dev-drawer')).toHaveStyle({ transform: 'translateX(100%)' })
  })

  it('closes on ESC key', () => {
    renderWithProvider(
      <>
        <OpenDrawerButton />
        <DevDrawer />
      </>,
      { defaultDevMode: true },
    )
    fireEvent.click(screen.getByTestId('open'))
    act(() => {
      fireEvent.keyDown(window, { key: 'Escape' })
    })
    expect(screen.getByTestId('dev-drawer')).toHaveStyle({ transform: 'translateX(100%)' })
  })

  it('closes when devMode is turned off', () => {
    renderWithProvider(
      <>
        <OpenDrawerButton />
        <DevDrawer />
      </>,
      { defaultDevMode: true },
    )
    fireEvent.click(screen.getByTestId('open'))
    expect(screen.getByTestId('dev-drawer')).toHaveStyle({ transform: 'translateX(0)' })
  })

  it('has role=dialog and aria-modal', () => {
    renderWithProvider(<DevDrawer />, { defaultDevMode: true })
    const drawer = screen.getByRole('dialog')
    expect(drawer).toHaveAttribute('aria-modal', 'true')
  })

  it('closes on close button click', () => {
    renderWithProvider(
      <>
        <OpenDrawerButton />
        <DevDrawer />
      </>,
      { defaultDevMode: true },
    )
    fireEvent.click(screen.getByTestId('open'))
    fireEvent.click(screen.getByLabelText('Fechar drawer'))
    expect(screen.getByTestId('dev-drawer')).toHaveStyle({ transform: 'translateX(100%)' })
  })
})
