/**
 * Ignite DLS Color System - TypeScript Types
 */

export type ColorCategory = 
  | 'primary'
  | 'neutral'
  | 'semantic'
  | 'background'
  | 'text'
  | 'border'
  | 'link'
  | 'focus'
  | 'status'
  | 'purple'

export type PrimaryColor = 
  | 'blue'
  | 'blue-hover'
  | 'blue-active'
  | 'blue-light'
  | 'green'
  | 'dark'
  | 'dark-light'

export type NeutralColor = 
  | 'gray-50'
  | 'gray-100'
  | 'gray-200'
  | 'gray-300'
  | 'gray-400'
  | 'gray-500'
  | 'gray-600'
  | 'gray-700'
  | 'gray-800'
  | 'gray-900'

export type SemanticColor = 
  | 'success'
  | 'success-light'
  | 'success-dark'
  | 'warning'
  | 'warning-light'
  | 'warning-dark'
  | 'error'
  | 'error-light'
  | 'error-dark'
  | 'info'
  | 'info-light'
  | 'info-dark'

export type BackgroundColor = 
  | 'primary'
  | 'secondary'
  | 'tertiary'
  | 'dark'

export type TextColor = 
  | 'primary'
  | 'secondary'
  | 'tertiary'
  | 'disabled'
  | 'inverse'

export type BorderColor = 
  | 'light'
  | 'medium'
  | 'dark'

export type LinkColor = 
  | 'default'
  | 'hover'
  | 'active'
  | 'visited'

export type FocusColor = 
  | 'ring'
  | 'ring-offset'

export type StatusColor = 
  | 'open'
  | 'open-bg'
  | 'draft'
  | 'draft-bg'
  | 'closed'
  | 'closed-bg'

export type PurpleColor = 
  | 'purple-50'
  | 'purple-100'
  | 'purple-200'
  | 'purple-300'
  | 'purple-400'
  | 'purple-500'
  | 'purple-600'
  | 'purple-700'
  | 'purple-800'
  | 'purple-900'

export interface ColorValue {
  hex: string
  rgb?: string
  rgba?: string
}

export interface ColorPalette {
  primary: Record<PrimaryColor, ColorValue>
  neutral: Record<NeutralColor, ColorValue>
  semantic: Record<SemanticColor, ColorValue>
  background: Record<BackgroundColor, ColorValue>
  text: Record<TextColor, ColorValue>
  border: Record<BorderColor, ColorValue>
  link: Record<LinkColor, ColorValue>
  focus: Record<FocusColor, ColorValue>
  status: Record<StatusColor, ColorValue>
  purple: Record<PurpleColor, ColorValue>
}

/**
 * Color values mapping
 */
export const Colors: ColorPalette = {
  primary: {
    blue: { hex: '#0D6D9E' },
    'blue-hover': { hex: '#0A5A7A' },
    'blue-active': { hex: '#084A62' },
    'blue-light': { hex: '#2F86BF' },
    green: { hex: '#13A85A' },
    dark: { hex: '#0F3528' },
    'dark-light': { hex: '#13352C' },
  },
  neutral: {
    'gray-50': { hex: '#F9FAFB' },
    'gray-100': { hex: '#F3F4F6' },
    'gray-200': { hex: '#E5E7EB' },
    'gray-300': { hex: '#D1D5DB' },
    'gray-400': { hex: '#9CA3AF' },
    'gray-500': { hex: '#6B7280' },
    'gray-600': { hex: '#4B5563' },
    'gray-700': { hex: '#374151' },
    'gray-800': { hex: '#1F2937' },
    'gray-900': { hex: '#111827' },
  },
  semantic: {
    success: { hex: '#13A85A' },
    'success-light': { hex: '#D1FAE5' },
    'success-dark': { hex: '#059669' },
    warning: { hex: '#F59E0B' },
    'warning-light': { hex: '#FEF3C7' },
    'warning-dark': { hex: '#D97706' },
    error: { hex: '#EF4444' },
    'error-light': { hex: '#FEE2E2' },
    'error-dark': { hex: '#DC2626' },
    info: { hex: '#0D6D9E' },
    'info-light': { hex: '#DBEAFE' },
    'info-dark': { hex: '#084A62' },
  },
  background: {
    primary: { hex: '#FFFFFF' },
    secondary: { hex: '#F5F7FA' },
    tertiary: { hex: '#F9FAFB' },
    dark: { hex: '#0F3528' },
  },
  text: {
    primary: { hex: '#111827' },
    secondary: { hex: '#4B5563' },
    tertiary: { hex: '#6B7280' },
    disabled: { hex: '#9CA3AF' },
    inverse: { hex: '#FFFFFF' },
  },
  border: {
    light: { hex: '#E5E7EB' },
    medium: { hex: '#D1D5DB' },
    dark: { hex: '#9CA3AF' },
  },
  link: {
    default: { hex: '#0D6D9E' },
    hover: { hex: '#0A5A7A' },
    active: { hex: '#084A62' },
    visited: { hex: '#6B46C1' },
  },
  focus: {
    ring: { hex: '#2F86BF' },
    'ring-offset': { hex: '#FFFFFF' },
  },
  status: {
    open: { hex: '#13A85A' },
    'open-bg': { hex: '#D1FAE5' },
    draft: { hex: '#F59E0B' },
    'draft-bg': { hex: '#FEF3C7' },
    closed: { hex: '#6B7280' },
    'closed-bg': { hex: '#F3F4F6' },
  },
  purple: {
    'purple-50': { hex: '#F5F3FF' },
    'purple-100': { hex: '#EDE9FE' },
    'purple-200': { hex: '#DDD6FE' },
    'purple-300': { hex: '#C4B5FD' },
    'purple-400': { hex: '#A78BFA' },
    'purple-500': { hex: '#8B5CF6' },
    'purple-600': { hex: '#6B46C1' },
    'purple-700': { hex: '#5B21B6' },
    'purple-800': { hex: '#4C1D95' },
    'purple-900': { hex: '#3B1A6B' },
  },
}

/**
 * Helper function to get color value
 */
export function getColor(category: ColorCategory, name: string): string {
  const categoryColors = Colors[category] as Record<string, ColorValue>
  return categoryColors[name]?.hex || '#000000'
}

/**
 * CSS variable names mapping
 */
export const ColorVariables = {
  primary: {
    blue: 'var(--color-primary-blue)',
    'blue-hover': 'var(--color-primary-blue-hover)',
    'blue-active': 'var(--color-primary-blue-active)',
    'blue-light': 'var(--color-primary-blue-light)',
    green: 'var(--color-primary-green)',
    dark: 'var(--color-primary-dark)',
    'dark-light': 'var(--color-primary-dark-light)',
  },
  neutral: {
    'gray-50': 'var(--color-gray-50)',
    'gray-100': 'var(--color-gray-100)',
    'gray-200': 'var(--color-gray-200)',
    'gray-300': 'var(--color-gray-300)',
    'gray-400': 'var(--color-gray-400)',
    'gray-500': 'var(--color-gray-500)',
    'gray-600': 'var(--color-gray-600)',
    'gray-700': 'var(--color-gray-700)',
    'gray-800': 'var(--color-gray-800)',
    'gray-900': 'var(--color-gray-900)',
  },
  semantic: {
    success: 'var(--color-success)',
    'success-light': 'var(--color-success-light)',
    'success-dark': 'var(--color-success-dark)',
    warning: 'var(--color-warning)',
    'warning-light': 'var(--color-warning-light)',
    'warning-dark': 'var(--color-warning-dark)',
    error: 'var(--color-error)',
    'error-light': 'var(--color-error-light)',
    'error-dark': 'var(--color-error-dark)',
    info: 'var(--color-info)',
    'info-light': 'var(--color-info-light)',
    'info-dark': 'var(--color-info-dark)',
  },
} as const
