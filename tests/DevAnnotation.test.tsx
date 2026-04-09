import { describe, it, expect, beforeEach } from 'vitest'
import { screen, fireEvent } from '@testing-library/react'
import { renderWithProvider } from './helpers'
import { DevAnnotation } from '../src/components/DevAnnotation'
import { DevDrawer } from '../src/components/DevDrawer'

const annotationProps = {
  region: 'Header',
  screen: 'Home',
  type: 'REST' as const,
  method: 'GET' as const,
  route: '/api/data',
}

describe('DevAnnotation', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('renders children without wrapper when devMode=off', () => {
    renderWithProvider(
      <DevAnnotation {...annotationProps}>
        <span data-testid="child">content</span>
      </DevAnnotation>,
    )
    expect(screen.getByTestId('child')).toBeInTheDocument()
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('renders children inside div with className when devMode=off and className provided', () => {
    const { container } = renderWithProvider(
      <DevAnnotation {...annotationProps} className="my-class">
        <span>content</span>
      </DevAnnotation>,
    )
    expect(container.querySelector('.my-class')).toBeInTheDocument()
  })

  it('shows annotation badge when devMode=on', () => {
    renderWithProvider(
      <DevAnnotation {...annotationProps}>
        <span>content</span>
      </DevAnnotation>,
      { defaultDevMode: true },
    )
    expect(screen.getByRole('button')).toBeInTheDocument()
    expect(screen.getByText('REST')).toBeInTheDocument()
    expect(screen.getByText('GET')).toBeInTheDocument()
  })

  it('renders multiple methods', () => {
    renderWithProvider(
      <DevAnnotation {...annotationProps} method={['GET', 'POST']}>
        <span>content</span>
      </DevAnnotation>,
      { defaultDevMode: true },
    )
    expect(screen.getByText('GET')).toBeInTheDocument()
    expect(screen.getByText('POST')).toBeInTheDocument()
  })

  it('button has accessible aria-label', () => {
    renderWithProvider(
      <DevAnnotation {...annotationProps}>
        <span>content</span>
      </DevAnnotation>,
      { defaultDevMode: true },
    )
    expect(screen.getByRole('button')).toHaveAttribute('aria-label')
  })

  it('opens drawer on badge click', () => {
    renderWithProvider(
      <>
        <DevAnnotation {...annotationProps}>
          <span>content</span>
        </DevAnnotation>
        <DevDrawer />
      </>,
      { defaultDevMode: true },
    )
    fireEvent.click(screen.getByRole('button', { name: /dev annotation/i }))
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(screen.getByText('Header')).toBeInTheDocument()
    expect(screen.getByText('Home')).toBeInTheDocument()
  })
})
