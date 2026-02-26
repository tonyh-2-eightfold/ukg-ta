import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, Search, Mic, Briefcase, Bell, HelpCircle, Palette } from 'lucide-react'
import ukgLogoDark from '../assets/images/ukg-logo-dark.svg'
import bryteLogo from '../assets/images/bryte-logo.svg'
import { currentUser } from '../data/user'

interface TopNavigationProps {
  onLogoClick?: () => void
}

const TopNavigation = ({ onLogoClick }: TopNavigationProps) => {
  const [isSearchOpen, setIsSearchOpen] = useState(false)

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-6 lg:gap-8">
          {/* Left Section - Branding and Navigation */}
          <div className="flex items-center gap-2 sm:gap-4 flex-shrink-0">
            <button className="p-2 text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors">
              <Menu className="w-5 h-5" />
            </button>
            
            {/* UKG Logo */}
            <button 
              onClick={onLogoClick}
              className="flex items-center gap-2 sm:gap-3 flex-shrink-0 hover:opacity-80 transition-opacity"
            >
              <img 
                src={ukgLogoDark} 
                alt="UKG Logo" 
                className="h-8 sm:h-10 w-auto"
              />
              <span className="hidden sm:inline text-gray-700 heading-2xs whitespace-nowrap">Recruiting</span>
            </button>
          </div>

          {/* Right Section - Search, Icons, and Profile */}
          <div className="flex items-center gap-2 sm:gap-4 flex-1 justify-end min-w-0 ml-4 lg:ml-8">
            {/* Search Bar - Hidden on mobile, shown on tablet+ */}
            <div className="hidden md:flex flex-1 max-w-2xl relative min-w-0">
              <div className="relative flex items-center w-full min-w-0">
                <div className="absolute left-3 flex items-center z-10">
                  <img 
                    src={bryteLogo} 
                    alt="Bryte" 
                    className="w-5 h-5"
                  />
                </div>
                <input
                  type="text"
                  placeholder="Search or ask Bryte"
                  className="w-full pl-10 pr-10 py-2.5 bg-gray-50 border border-gray-200 rounded-lg form-md-enabled text-gray-600 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent shadow-sm min-w-0"
                />
                <button className="absolute right-3 p-1 text-gray-400 hover:text-gray-600 transition-colors flex-shrink-0">
                  <Mic className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Mobile Search Button - Shown on mobile only */}
            <button 
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="md:hidden p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Mobile Search Bar - Expandable on mobile */}
            {isSearchOpen && (
              <div className="md:hidden absolute top-16 left-0 right-0 bg-white border-b border-gray-200 p-4 z-50">
                <div className="relative flex items-center">
                  <div className="absolute left-3 flex items-center z-10">
                    <img 
                      src={bryteLogo} 
                      alt="Bryte" 
                      className="w-5 h-5"
                    />
                  </div>
                  <input
                    type="text"
                    placeholder="Search or ask Bryte"
                    className="w-full pl-10 pr-10 py-2.5 bg-gray-50 border border-gray-200 rounded-lg form-md-enabled text-gray-600 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent shadow-sm"
                    autoFocus
                  />
                  <button 
                    onClick={() => setIsSearchOpen(false)}
                    className="absolute right-3 p-1 text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <Mic className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Utility Icons */}
            <div className="flex items-center gap-1 sm:gap-2 flex-shrink-0">
              {/* Briefcase Icon - Hidden on mobile */}
              <button className="hidden sm:flex p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors">
                <Briefcase className="w-5 h-5" />
              </button>

              {/* Bell Icon */}
              <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>

              {/* Help Icon - Hidden on mobile */}
              <button className="hidden sm:flex p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors">
                <HelpCircle className="w-5 h-5" />
              </button>

              {/* Design system - for development/documentation */}
              <Link
                to="/design-system"
                className="hidden sm:flex p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors"
                title="Design system"
              >
                <Palette className="w-5 h-5" />
              </Link>
            </div>

            {/* User Profile */}
            <button
              className="ml-1 sm:ml-2 hover:opacity-80 transition-opacity flex-shrink-0 rounded-full focus:outline-none focus:ring-2 focus:ring-[#0D6D9E] focus:ring-offset-2"
              title={`${currentUser.name}, ${currentUser.title}, ${currentUser.company}`}
            >
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-br from-blue-200 via-purple-200 to-pink-200 flex items-center justify-center ring-2 ring-white shadow-sm overflow-hidden">
                <span className="text-xs sm:text-sm font-semibold text-gray-700">{currentUser.initial}</span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default TopNavigation
