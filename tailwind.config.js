/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'sans': ['DM Sans', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        'gilroy': ['Gilroy', 'system-ui', 'sans-serif'],
      },
      colors: {
        // Primary Colors
        'primary-blue': {
          DEFAULT: '#0D6D9E',
          hover: '#0A5A7A',
          active: '#084A62',
          light: '#2F86BF',
        },
        'primary-green': '#13A85A',
        'primary-dark': {
          DEFAULT: '#0F3528',
          light: '#13352C',
        },
        
        // Neutral Grays
        gray: {
          50: '#F9FAFB',
          100: '#F3F4F6',
          200: '#E5E7EB',
          300: '#D1D5DB',
          400: '#9CA3AF',
          500: '#6B7280',
          600: '#4B5563',
          700: '#374151',
          800: '#1F2937',
          900: '#111827',
        },
        
        // Semantic Colors
        success: {
          DEFAULT: '#13A85A',
          light: '#D1FAE5',
          dark: '#059669',
        },
        warning: {
          DEFAULT: '#F59E0B',
          light: '#FEF3C7',
          dark: '#D97706',
        },
        error: {
          DEFAULT: '#EF4444',
          light: '#FEE2E2',
          dark: '#DC2626',
        },
        info: {
          DEFAULT: '#0D6D9E',
          light: '#DBEAFE',
          dark: '#084A62',
        },
        
        // Status Colors
        status: {
          open: '#13A85A',
          'open-bg': '#D1FAE5',
          draft: '#F59E0B',
          'draft-bg': '#FEF3C7',
          closed: '#6B7280',
          'closed-bg': '#F3F4F6',
        },
        
        // Purple Scale
        purple: {
          50: '#F5F3FF',
          100: '#EDE9FE',
          200: '#DDD6FE',
          300: '#C4B5FD',
          400: '#A78BFA',
          500: '#8B5CF6',
          600: '#6B46C1',
          700: '#5B21B6',
          800: '#4C1D95',
          900: '#3B1A6B',
        },
        
        // Legacy UKG colors (for backward compatibility)
        'ukg-blue': '#0D6D9E',
        'ukg-green': '#13A85A',
        'ukg-dark': '#0F3528',
        'ukg-light': '#F5F7FA',
      },
      spacing: {
        // Ignite DLS spacing scale
        'ignite-xs': '0.25rem', // 4px
        'ignite-sm': '0.5rem',  // 8px
        'ignite-md': '1rem',    // 16px
        'ignite-lg': '1.5rem',  // 24px
        'ignite-xl': '2rem',    // 32px
      },
      borderRadius: {
        'ignite': '0.5rem', // 8px - standard Ignite border radius
        'ignite-full': '9999px', // Full rounded for buttons
        'button': '50px', // 50px corner radius for all buttons (Figma equivalent)
      },
    },
  },
  plugins: [
    function({ addComponents, theme }) {
      addComponents({
        // Ignite Button Base Styles
        '.ignite-button': {
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: theme('fontFamily.sans'),
          fontWeight: '600',
          transition: 'all 0.3s ease',
          whiteSpace: 'nowrap',
          flexShrink: 0,
          '&:focus': {
            outline: 'none',
          },
          '&:disabled': {
            opacity: '0.5',
            cursor: 'not-allowed',
          },
          '& *': {
            whiteSpace: 'nowrap',
          },
        },
        '.ignite-button-large': {
          paddingTop: '12px',
          paddingBottom: '12px',
          paddingLeft: '16px',
          paddingRight: '16px',
          fontSize: '16px',
          lineHeight: '1.125em', // 18px for 16px font
          letterSpacing: '-0.05em', // -5.625% of 16px ≈ -0.9px
          gap: '6px',
        },
        '.ignite-button-medium': {
          paddingTop: '8px',
          paddingBottom: '8px',
          paddingLeft: '12px',
          paddingRight: '12px',
          fontSize: '0.875rem', // 14px
          gap: '6px',
        },
        '.ignite-button-high': {
          backgroundColor: '#0D6D9E',
          color: '#FFFFFF',
          border: 'none',
          '&:hover': {
            backgroundColor: '#0A5A7A',
          },
          '&:focus': {
            ringWidth: '2px',
            ringColor: '#2F86BF',
            ringOffsetWidth: '2px',
            ringOffsetColor: '#FFFFFF',
          },
        },
        
        // Ignite Select Base Styles
        '.ignite-select': {
          fontFamily: theme('fontFamily.sans'),
          fontSize: '1rem', // 16px
          fontWeight: '400',
          lineHeight: '1.5',
          letterSpacing: '0',
          backgroundColor: '#FFFFFF',
          border: '1px solid #D1D5DB',
          borderRadius: '0.375rem', // 6px
          padding: '0.5rem 0.75rem', // py-2 px-3
          transition: 'colors 0.2s ease',
          '&:hover': {
            borderColor: '#9CA3AF',
          },
          '&:focus': {
            outline: 'none',
            ringWidth: '2px',
            ringColor: '#2F86BF',
            ringOffsetWidth: '1px',
            ringOffsetColor: '#FFFFFF',
            borderColor: '#0D6D9E',
          },
          '&:disabled': {
            backgroundColor: '#F9FAFB',
            color: '#9CA3AF',
            cursor: 'not-allowed',
          },
        },
        '.ignite-select-open': {
          borderColor: '#0D6D9E',
          ringWidth: '2px',
          ringColor: '#2F86BF',
          ringOffsetWidth: '1px',
          ringOffsetColor: '#FFFFFF',
        },
        '.ignite-select-option': {
          padding: '0.5rem 1rem', // py-2 px-4
          fontSize: '1rem',
          fontWeight: '400',
          lineHeight: '1.5',
          '&:hover': {
            backgroundColor: '#F9FAFB',
          },
        },
        '.ignite-select-option-selected': {
          backgroundColor: '#F9FAFB',
          color: '#0D6D9E',
          fontWeight: '500',
        },
        
        // Ignite Tab Styles
        '.ignite-tab': {
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: theme('fontFamily.sans'),
          fontSize: '14px',
          fontWeight: '600',
          lineHeight: '1.1428571428571428em', // 16px for 14px font
          letterSpacing: '-0.04285714456013271em', // -4.285714456013271% ≈ -0.6px
          paddingTop: '14px',
          paddingBottom: '14px',
          paddingLeft: '16px',
          paddingRight: '16px',
          gap: '8px',
          transition: 'all 0.2s ease',
          cursor: 'pointer',
          backgroundColor: 'transparent',
          border: 'none',
          outline: 'none',
          whiteSpace: 'nowrap',
        },
        '.ignite-tab-active': {
          color: '#0D6D9E',
        },
        '.ignite-tab-inactive': {
          color: 'rgba(0, 0, 0, 0.6)', // text_lowEmphasis_onLight
          '&:hover': {
            color: 'rgba(0, 0, 0, 0.95)', // text_highEmphasis_onLight
            backgroundColor: '#F9FAFB',
          },
        },
      })
    },
  ],
}
