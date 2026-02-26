/**
 * Ignite DLS Typography System - TypeScript Types
 */

export type DisplaySize = 'lg' | 'md' | 'sm' | 'xs' | '2xs'
export type HeadingSize = 'lg' | 'md' | 'sm' | 'xs' | '2xs' | '3xs'
export type SubheadingSize = 'lg' | 'md' | 'sm'
export type BodySize = 'normal' | 'small' | 'xs'
export type DataSize = 'normal' | 'small' | 'xs'
export type DataEmphasis = 'high' | 'mid' | 'low'
export type ButtonSize = 'lg'
export type ButtonState = 'enabled' | 'disabled'
export type FormSize = 'md' | 'sm'
export type FormState = 'enabled' | 'disabled'
export type AvatarSize = 'lg' | 'sm'

export interface TypographyStyle {
  fontFamily: string
  fontSize: number
  fontWeight: number
  fontStyle?: string
  lineHeight: number | string
  letterSpacing: number | string
  maxWidth?: string
}

export interface DisplayStyle extends TypographyStyle {
  type: 'display'
  size: DisplaySize
}

export interface HeadingStyle extends TypographyStyle {
  type: 'heading'
  size: HeadingSize
}

export interface SubheadingStyle extends TypographyStyle {
  type: 'subheading'
  size: SubheadingSize
}

export interface BodyStyle extends TypographyStyle {
  type: 'body' | 'copy'
  size: BodySize
  maxWidth: string
}

export interface DataStyle extends TypographyStyle {
  type: 'data'
  size: DataSize
  emphasis: DataEmphasis
}

export interface ButtonStyle extends TypographyStyle {
  type: 'button'
  size: ButtonSize
  state: ButtonState
}

export interface FormStyle extends TypographyStyle {
  type: 'form'
  size: FormSize
  state: FormState
  mono?: boolean
}

export interface AvatarStyle extends TypographyStyle {
  type: 'avatar'
  size: AvatarSize
}

export interface LinkStyle {
  type: 'link'
  baseStyle: BodyStyle | DataStyle
  states: {
    enabled: string
    hover: string
    focus: string
    active: string
    visited: string
  }
}

export type TypographyVariant =
  | DisplayStyle
  | HeadingStyle
  | SubheadingStyle
  | BodyStyle
  | DataStyle
  | ButtonStyle
  | FormStyle
  | AvatarStyle
  | LinkStyle

/**
 * Typography class name mappings
 */
export const TypographyClasses = {
  // Display
  displayLg: 'display-lg',
  displayMd: 'display-md',
  displaySm: 'display-sm',
  displayXs: 'display-xs',
  display2xs: 'display-2xs',
  
  // Heading
  headingLg: 'heading-lg',
  headingMd: 'heading-md',
  headingSm: 'heading-sm',
  headingXs: 'heading-xs',
  heading2xs: 'heading-2xs',
  heading3xs: 'heading-3xs',
  headingBox: 'heading-box',
  headingTab: 'heading-tab',
  
  // Subheading
  subheadingLg: 'subheading-lg',
  subheadingMd: 'subheading-md',
  subheadingSm: 'subheading-sm',
  
  // Body/Copy
  bodyNormal: 'body-normal',
  copyMd: 'copy-md',
  bodySmall: 'body-small',
  copySm: 'copy-sm',
  copySmBold: 'copy-sm-bold',
  bodyXs: 'body-xs',
  copyXs: 'copy-xs',
  copyMdMono: 'copy-md-mono',
  copySmMono: 'copy-sm-mono',
  copyXsMono: 'copy-xs-mono',
  
  // Data
  dataNormalHigh: 'data-normal-high',
  dataNormalMid: 'data-normal-mid',
  dataNormalLow: 'data-normal-low',
  dataNormalDisabled: 'data-normal-disabled',
  dataSmallHigh: 'data-small-high',
  dataSmallMid: 'data-small-mid',
  dataSmallLow: 'data-small-low',
  dataSmallCondensedLow: 'data-small-condensed-low',
  dataXsHigh: 'data-xs-high',
  dataXsMid: 'data-xs-mid',
  dataXsLow: 'data-xs-low',
  
  // Button
  buttonLgEnabled: 'button-lg-enabled',
  buttonLgDisabled: 'button-lg-disabled',
  
  // Form
  formMdEnabled: 'form-md-enabled',
  formMdMonoEnabled: 'form-md-mono-enabled',
  formMdMonoDisabled: 'form-md-mono-disabled',
  formSmMonoEnabled: 'form-sm-mono-enabled',
  formSmMonoDisabled: 'form-sm-mono-disabled',
  
  // Navigation
  navigationDisabled: 'navigation-disabled',
  navigationParentDisabled: 'navigation-parent-disabled',
  
  // Avatar
  avatarLg: 'avatar-lg',
  avatarSm: 'avatar-sm',
  
  // Monospaced
  monospaced: 'monospaced',
  
  // Links
  link: 'link',
  linkBodyNormal: 'link-body-normal',
  linkBodySmall: 'link-body-small',
  linkDataNormal: 'link-data-normal',
  linkDataSmall: 'link-data-small',
  linkCopyMd: 'link-copy-md',
  linkCopySm: 'link-copy-sm',
  linkCopyXs: 'link-copy-xs',
} as const

export type TypographyClassName = typeof TypographyClasses[keyof typeof TypographyClasses]

/**
 * Helper function to get typography class name
 */
export function getTypographyClass(
  type: 'display' | 'heading' | 'subheading' | 'body' | 'copy' | 'data' | 'button' | 'form' | 'avatar' | 'link',
  size?: string,
  emphasis?: DataEmphasis,
  state?: string
): string {
  if (type === 'display') {
    return `display-${size}`
  } else if (type === 'heading') {
    return `heading-${size}`
  } else if (type === 'subheading') {
    return `subheading-${size}`
  } else if (type === 'body' || type === 'copy') {
    if (size === 'normal') return 'body-normal'
    if (size === 'small') return 'body-small'
    if (size === 'xs') return 'body-xs'
    return `copy-${size}`
  } else if (type === 'data') {
    return `data-${size}-${emphasis}`
  } else if (type === 'button') {
    return `button-${size}-${state}`
  } else if (type === 'form') {
    return `form-${size}-${state}`
  } else if (type === 'avatar') {
    return `avatar-${size}`
  } else if (type === 'link') {
    return `link-${size}`
  }
  return ''
}
