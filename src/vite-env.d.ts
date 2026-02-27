/// <reference types="vite/client" />

declare module '@tonyh-2-eightfold/ef-design-system' {
  import type { ComponentType } from 'react'
  export const Button: ComponentType<{
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'orange'
    className?: string
    type?: 'button' | 'submit' | 'reset'
    disabled?: boolean
    children?: React.ReactNode
  } & React.ButtonHTMLAttributes<HTMLButtonElement>>
  export const Navbar: ComponentType<{
    tabs: Array<{ id: string; label: string; path?: string; chevron?: boolean }>
    avatarMenuItems: Array<{ label: string; path: string }>
    user: { name: string; avatarType: 'photo' | 'initials'; avatarPhotoSrc?: string; avatarInitials?: string; avatarColor?: string }
    switchOptions?: Array<{ userId: string; label: string }>
    onSwitchUser?: (userId: string) => void
    activePath?: string
    homePath?: string
    logoSrc?: string
    productName?: string
    productIconSrc?: string
    searchPlaceholder?: string
    onSearchChange?: (value: string) => void
    LinkComponent?: ComponentType<any>
    NavLinkComponent?: ComponentType<any>
  }>
}
