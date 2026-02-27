import { Link, NavLink, useLocation } from 'react-router-dom'
import { Navbar } from '@tonyh-2-eightfold/ef-design-system'
import ukgLogoDark from '../assets/images/ukg-logo-dark.svg'
import { currentUser } from '../data/user'

interface AppNavbarProps {
  onLogoClick?: () => void
}

const NAVBAR_TABS = [
  { id: 'recruiting', label: 'Recruiting', path: '/' },
  { id: 'design-system', label: 'Design System', path: '/design-system' },
]

const AVATAR_MENU_ITEMS = [
  { label: 'My Profile', path: '/profile' },
  { label: 'Settings', path: '/settings' },
]

const AppNavbar = ({ onLogoClick }: AppNavbarProps) => {
  const location = useLocation()
  const pathname = location.pathname

  const user = {
    name: currentUser.name,
    avatarType: 'initials' as const,
    avatarInitials: currentUser.initial,
    avatarColor: 'linear-gradient(to bottom right, #bfdbfe, #e9d5ff, #fbcfe8)',
  }

  const LinkWithLogoClick = ({ to, children, ...rest }: React.ComponentProps<typeof Link>) => (
    <Link
      to={to}
      {...rest}
      onClick={to === '/' ? onLogoClick : undefined}
    >
      {children}
    </Link>
  )

  return (
    <Navbar
      tabs={NAVBAR_TABS}
      avatarMenuItems={AVATAR_MENU_ITEMS}
      user={user}
      activePath={pathname}
      homePath="/"
      logoSrc={ukgLogoDark}
      productName="Recruiting"
      productIconSrc={ukgLogoDark}
      searchPlaceholder="Search or ask Bryte"
      LinkComponent={LinkWithLogoClick}
      NavLinkComponent={NavLink}
    />
  )
}

export default AppNavbar
