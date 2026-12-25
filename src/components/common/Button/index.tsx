import { forwardRef } from 'react'
import { ButtonProps, ButtonSize, ButtonVariant } from './types'

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-ink-primary text-ink-inverted border border-transparent hover:opacity-90',
  accent:
    'bg-accent text-accent-foreground border border-transparent hover:bg-accent-hover',
  secondary:
    'bg-surface-subtle text-ink-primary border border-border-subtle hover:bg-surface-hover hover:border-border-strong',
  outline:
    'bg-transparent text-ink-primary border border-border-strong hover:bg-surface-subtle',
  ghost:
    'bg-transparent text-ink-secondary border border-transparent hover:text-ink-primary hover:bg-surface-subtle',
}

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'h-8 px-3 text-xs gap-1.5',
  md: 'h-9 px-4 text-sm gap-2',
  lg: 'h-11 px-5 text-sm gap-2',
  icon: 'h-9 w-9 p-0',
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      variant = 'primary',
      size = 'md',
      className = '',
      type = 'button',
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        type={type}
        className={`inline-flex items-center justify-center rounded-md font-medium transition-all duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface-base disabled:pointer-events-none disabled:opacity-50 ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
        {...props}
      >
        {children}
      </button>
    )
  }
)

Button.displayName = 'Button'
