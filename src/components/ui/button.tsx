import * as React from 'react'
import { Button as DSButton } from '@tonyh-2-eightfold/ef-design-system'
import { cn } from '@/lib/utils'

type DSVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'orange'

const variantMap: Record<string, DSVariant> = {
  primary: 'primary',
  default: 'primary',
  secondary: 'secondary',
  primaryOutline: 'outline',
  outline: 'outline',
  ghost: 'ghost',
  link: 'ghost',
  destructive: 'orange',
}

const sizeClasses: Record<string, string> = {
  default: 'h-10 px-4',
  sm: 'h-9 px-3',
  lg: 'h-12 px-8',
  icon: 'h-10 w-10 p-0',
}

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'link' | 'primaryOutline' | 'destructive' | 'default'
  size?: 'default' | 'sm' | 'lg' | 'icon'
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', size = 'default', ...props }) => {
    const dsVariant = variantMap[variant] ?? 'primary'
    const sizeClass = sizeClasses[size] ?? ''

    return (
      <DSButton
        variant={dsVariant}
        className={cn(sizeClass, variant === 'link' && 'underline-offset-4 hover:underline', className)}
        {...props}
      />
    )
  }
)
Button.displayName = 'Button'

export { Button }
