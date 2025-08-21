import React from 'react'
import '../styles/tokens.css'
import styles from './Button.module.css'

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: 'primary' | 'secondary' | 'ghost'
}

export const Button: React.FC<ButtonProps> = ({
    variant = 'primary',
    children,
    className,
    ...props
}) => {
    const variantClass: Record<NonNullable<ButtonProps['variant']>, string> = {
        primary: styles.primary,
        secondary: styles.secondary,
        ghost: styles.ghost,
    }
    const classes = [styles.base, variantClass[variant], className]
        .filter(Boolean)
        .join(' ')

    return (
        <button className={classes} data-variant={variant} {...props}>
            {children}
        </button>
    )
}


