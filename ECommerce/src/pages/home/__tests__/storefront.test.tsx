import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import App from '../../../App'

const renderStorefront = () => render(<App />)

describe('modern storefront', () => {
  it('synchronizes the header and audience tile selection', async () => {
    const user = userEvent.setup()
    renderStorefront()

    await user.click(screen.getByRole('button', { name: 'Open navigation menu' }))
    await user.click(screen.getByRole('button', { name: 'Men' }))

    expect(screen.getByRole('button', { name: 'Shop Men' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('heading', { name: 'Men\'s edit' })).toBeInTheDocument()
  })

  it('shows scoped in-place search results and returns to browsing', async () => {
    const user = userEvent.setup()
    renderStorefront()

    await user.type(screen.getByRole('textbox', { name: 'Search fashion' }), 'blazer')
    await user.click(screen.getByRole('button', { name: 'Search' }))

    expect(screen.getByRole('heading', { name: 'Search results for "blazer"' })).toBeInTheDocument()
    expect(screen.getAllByText('Women').length).toBeGreaterThan(0)

    await user.click(screen.getByRole('button', { name: 'Back to browsing' }))

    expect(screen.getByRole('heading', { name: 'Women\'s edit' })).toBeInTheDocument()
  })

  it('keeps discovery content visible and guides the shopper for whitespace search', async () => {
    const user = userEvent.setup()
    renderStorefront()

    await user.type(screen.getByRole('textbox', { name: 'Search fashion' }), '   ')
    await user.click(screen.getByRole('button', { name: 'Search' }))

    expect(screen.getByText('Enter a search term.')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Women\'s edit' })).toBeInTheDocument()
  })

  it('provides all five category paths and shows category results in place', async () => {
    const user = userEvent.setup()
    renderStorefront()

    await user.click(screen.getByRole('button', { name: 'Open navigation menu' }))

    for (const category of ['Clothes', 'Shoes', 'Sport', 'Accessories', 'Discounts']) {
      expect(screen.getByRole('button', { name: category })).toBeInTheDocument()
    }

    await user.click(screen.getByRole('button', { name: 'Clothes' }))

    expect(screen.getByRole('heading', { name: 'Clothes for Women' })).toBeInTheDocument()
  })

  it('makes four featured brands keyboard-operable and opens an in-place collection', async () => {
    const user = userEvent.setup()
    renderStorefront()

    expect(screen.getAllByTestId('featured-brand')).toHaveLength(4)

    screen.getByRole('button', { name: 'Aureon Studio' }).focus()
    await user.keyboard('{Enter}')

    expect(screen.getByRole('heading', { name: 'Aureon Studio collection' })).toBeInTheDocument()
  })

  it('shows the corresponding local sample shoe photos for women and men', async () => {
    const user = userEvent.setup()
    renderStorefront()

    await user.click(screen.getByRole('button', { name: 'Open navigation menu' }))
    await user.click(screen.getByRole('button', { name: 'Shoes' }))
    expect(screen.getByRole('img', { name: 'Дамски бели кецове' })).toHaveAttribute('src', '/images/products/women-sneakers.jpg')

    await user.click(screen.getByRole('button', { name: 'Open navigation menu' }))
    await user.click(screen.getByRole('button', { name: 'Men' }))
    await user.click(screen.getByRole('button', { name: 'Open navigation menu' }))
    await user.click(screen.getByRole('button', { name: 'Shoes' }))
    expect(screen.getByRole('img', { name: 'Мъжки черни кецове' })).toHaveAttribute('src', '/images/products/men-sneakers.jpg')
    expect(screen.queryByRole('img', { name: 'Дамски бели кецове' })).not.toBeInTheDocument()
  })
})
