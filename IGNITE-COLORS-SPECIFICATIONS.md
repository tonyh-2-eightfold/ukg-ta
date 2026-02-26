# Ignite DLS - Complete Color Specifications

Based on the Figma design system and extracted data, here are all color specifications:

## Color Categories

### Primary Colors
Used for primary actions, branding, and key UI elements.

- **Primary Blue**: `#0D6D9E`
  - Hover: `#0A5A7A`
  - Active: `#084A62`
  - Light: `#2F86BF` (focus rings)
  
- **Primary Green**: `#13A85A`
  - Success indicators, positive actions
  
- **Primary Dark**: `#0F3528`
  - Dark backgrounds, high contrast text
  - Light variant: `#13352C` (buttons, dark elements)

### Neutral Grays
Used for text, borders, backgrounds, and subtle UI elements.

- **Gray 50**: `#F9FAFB` - Lightest background
- **Gray 100**: `#F3F4F6` - Light backgrounds
- **Gray 200**: `#E5E7EB` - Borders, dividers
- **Gray 300**: `#D1D5DB` - Subtle borders
- **Gray 400**: `#9CA3AF` - Disabled text, icons
- **Gray 500**: `#6B7280` - Secondary text, low emphasis data
- **Gray 600**: `#4B5563` - Mid emphasis data, secondary text
- **Gray 700**: `#374151` - Tertiary text
- **Gray 800**: `#1F2937` - Dark text
- **Gray 900**: `#111827` - Primary text

### Semantic Colors
Used to convey meaning and status.

#### Success
- **Success**: `#13A85A` - Success states, positive feedback
- **Success Light**: `#D1FAE5` - Success backgrounds
- **Success Dark**: `#059669` - Dark success states

#### Warning
- **Warning**: `#F59E0B` - Warning states, caution
- **Warning Light**: `#FEF3C7` - Warning backgrounds
- **Warning Dark**: `#D97706` - Dark warning states

#### Error
- **Error**: `#EF4444` - Error states, destructive actions
- **Error Light**: `#FEE2E2` - Error backgrounds
- **Error Dark**: `#DC2626` - Dark error states

#### Info
- **Info**: `#0D6D9E` - Informational messages
- **Info Light**: `#DBEAFE` - Info backgrounds
- **Info Dark**: `#084A62` - Dark info states

### Background Colors
Used for page and component backgrounds.

- **Background Primary**: `#FFFFFF` - Main content background
- **Background Secondary**: `#F5F7FA` - Page background, subtle sections
- **Background Tertiary**: `#F9FAFB` - Alternate backgrounds
- **Background Dark**: `#0F3528` - Dark mode backgrounds

### Text Colors
Used for all text content.

- **Text Primary**: `#111827` - Main body text, headings
- **Text Secondary**: `#4B5563` - Secondary text, mid emphasis
- **Text Tertiary**: `#6B7280` - Tertiary text, low emphasis
- **Text Disabled**: `#9CA3AF` - Disabled text, placeholders
- **Text Inverse**: `#FFFFFF` - Text on dark backgrounds

### Border Colors
Used for borders, dividers, and separators.

- **Border Light**: `#E5E7EB` - Subtle borders, dividers
- **Border Medium**: `#D1D5DB` - Standard borders
- **Border Dark**: `#9CA3AF` - Prominent borders

### Link Colors
Used for hyperlinks and interactive text.

- **Link Default**: `#0D6D9E` - Standard link color
- **Link Hover**: `#0A5A7A` - Link hover state
- **Link Active**: `#084A62` - Link active/pressed state
- **Link Visited**: `#6B46C1` - Visited link color (purple-600)

### Focus Colors
Used for focus indicators and accessibility.

- **Focus Ring**: `#2F86BF` - Focus outline color
- **Focus Ring Offset**: `#FFFFFF` - Focus ring offset background

### Status Colors
Used for status indicators and badges.

- **Status Open**: `#13A85A` - Open status (green)
- **Status Open Background**: `#D1FAE5` - Open status background
- **Status Draft**: `#F59E0B` - Draft status (yellow/orange)
- **Status Draft Background**: `#FEF3C7` - Draft status background
- **Status Closed**: `#6B7280` - Closed status (gray)
- **Status Closed Background**: `#F3F4F6` - Closed status background

### Purple Scale
Used for visited links, accents, and special UI elements.

- **Purple 50**: `#F5F3FF` - Lightest purple
- **Purple 100**: `#EDE9FE`
- **Purple 200**: `#DDD6FE`
- **Purple 300**: `#C4B5FD`
- **Purple 400**: `#A78BFA`
- **Purple 500**: `#8B5CF6`
- **Purple 600**: `#6B46C1` - Visited links
- **Purple 700**: `#5B21B6`
- **Purple 800**: `#4C1D95`
- **Purple 900**: `#3B1A6B` - Darkest purple

## Usage Guidelines

### Primary Colors
- Use Primary Blue for primary actions, links, and interactive elements
- Use Primary Green for success states and positive feedback
- Use Primary Dark for high-contrast text on light backgrounds

### Neutral Grays
- Use Gray 900 for primary text (headings, body)
- Use Gray 600 for secondary text (metadata, labels)
- Use Gray 500 for tertiary text (subtle information)
- Use Gray 400 for disabled states
- Use Gray 200-300 for borders and dividers
- Use Gray 50-100 for backgrounds

### Semantic Colors
- Use Success colors for positive actions and confirmations
- Use Warning colors for cautionary messages
- Use Error colors for errors and destructive actions
- Use Info colors for informational messages

### Status Colors
- Use Status Open for active/open items
- Use Status Draft for in-progress items
- Use Status Closed for completed/inactive items

## CSS Variables

All colors are available as CSS variables in `src/styles/colors.css`:
- `--color-primary-blue`
- `--color-gray-600`
- `--color-success`
- etc.

## Tailwind Classes

All colors are available as Tailwind utility classes:
- `bg-primary-blue`
- `text-gray-600`
- `border-gray-200`
- `bg-status-open`
- etc.

## TypeScript Types

Color types and helpers are available in `src/types/colors.ts`:
- `Colors` object with all color values
- `getColor()` helper function
- Type-safe color category types
