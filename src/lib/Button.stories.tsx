import type { Meta, StoryObj } from '@storybook/react'
import { Button } from './Button'

const meta = {
    title: 'Components/Button',
    component: Button,
    tags: ['autodocs'],
    args: {
        children: 'Button',
        disabled: false,
    },
    argTypes: {
        variant: {
            control: { type: 'radio' },
            options: ['primary', 'secondary', 'ghost'],
        },
        disabled: {
            control: { type: 'boolean' },
        },
    },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
    args: { variant: 'primary' },
}

export const Secondary: Story = {
    args: {
        variant: 'secondary',
        disabled: false
    },
}

export const Ghost: Story = {
    args: {
        variant: 'ghost',
        disabled: false
    },
}




