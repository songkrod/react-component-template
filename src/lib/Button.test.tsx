import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { Button } from './Button'

describe('Button', () => {
    it('renders default state and respects props (1. display by props + default)', () => {
        render(<Button>Click me</Button>)
        const btn = screen.getByRole('button', { name: /click me/i })
        expect(btn).toBeInTheDocument()
        // default variant is primary: we assert via data-attribute instead of class
        expect(btn).toHaveAttribute('data-variant', 'primary')
    })

    it('updates classes when props change (2. change props)', () => {
        const { rerender } = render(<Button variant="primary">A</Button>)
        const btn = screen.getByRole('button', { name: 'A' })
        expect(btn).toHaveAttribute('data-variant', 'primary')

        rerender(<Button variant="secondary">A</Button>)
        expect(screen.getByRole('button', { name: 'A' })).toHaveAttribute('data-variant', 'secondary')

        rerender(<Button variant="ghost">A</Button>)
        expect(screen.getByRole('button', { name: 'A' })).toHaveAttribute('data-variant', 'ghost')
    })

    it('handles interactive clicks and disabled state (3. interactive)', async () => {
        const user = userEvent.setup()
        const onClick = vi.fn()
        render(
            <>
                <Button onClick={onClick}>Enabled</Button>
                <Button onClick={onClick} disabled>
                    Disabled
                </Button>
            </>
        )

        await user.click(screen.getByRole('button', { name: 'Enabled' }))
        expect(onClick).toHaveBeenCalledTimes(1)

        await user.click(screen.getByRole('button', { name: 'Disabled' }))
        expect(onClick).toHaveBeenCalledTimes(1)
    })

    it('fires events correctly (4. fire event)', async () => {
        const user = userEvent.setup()
        const onFocus = vi.fn()
        const onBlur = vi.fn()
        const onKeyDown = vi.fn()
        render(
            <Button onFocus={onFocus} onBlur={onBlur} onKeyDown={onKeyDown}>
                Eventful
            </Button>
        )

        const btn = screen.getByRole('button', { name: 'Eventful' })
        await user.tab()
        expect(btn).toHaveFocus()
        expect(onFocus).toHaveBeenCalled()

        await user.keyboard('{Enter}')
        expect(onKeyDown).toHaveBeenCalled()

        await user.tab()
        expect(onBlur).toHaveBeenCalled()
    })
})


