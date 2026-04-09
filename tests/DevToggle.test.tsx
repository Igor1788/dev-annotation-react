import { describe, it, expect, vi, beforeEach } from 'vitest'
import { screen, fireEvent } from '@testing-library/react'
import { renderWithProvider } from './helpers'
import { DevToggle } from '../src/components/DevToggle'

describe('DevToggle', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('renders with "Dev" label when off', () => {
    renderWithProvider(<DevToggle />)
    expect(screen.getByRole('button')).toHaveTextContent('Dev')
  })

  it('renders with "Dev Mode" label when on', () => {
    renderWithProvider(<DevToggle />, { defaultDevMode: true })
    expect(screen.getByRole('button')).toHaveTextContent('Dev Mode')
  })

  it('toggles devMode on click', () => {
    renderWithProvider(<DevToggle />)
    fireEvent.click(screen.getByRole('button'))
    expect(screen.getByRole('button')).toHaveTextContent('Dev Mode')
  })

  it('calls onToggle with new state', () => {
    const onToggle = vi.fn()
    renderWithProvider(<DevToggle onToggle={onToggle} />)
    fireEvent.click(screen.getByRole('button'))
    expect(onToggle).toHaveBeenCalledWith(true)
  })

  it('has aria-pressed attribute', () => {
    renderWithProvider(<DevToggle />)
    expect(screen.getByRole('button')).toHaveAttribute('aria-pressed', 'false')
    fireEvent.click(screen.getByRole('button'))
    expect(screen.getByRole('button')).toHaveAttribute('aria-pressed', 'true')
  })

  it('has aria-label', () => {
    renderWithProvider(<DevToggle />)
    expect(screen.getByRole('button')).toHaveAttribute('aria-label')
  })
})
